import { ExamResult, GFormEntryIds } from '../types';

export const DEFAULT_GFORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeictRhQ5MXVG-DhZcMc7hRk8tHUAWsMsrrCpNZbTY4fSxG5g/viewform';

export const DEFAULT_GFORM_RESPONSE_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeictRhQ5MXVG-DhZcMc7hRk8tHUAWsMsrrCpNZbTY4fSxG5g/formResponse';

const GFORM_STORAGE_KEY = 'stm_custom_gform_url';
const GFORM_ENTRIES_STORAGE_KEY = 'stm_custom_gform_entry_ids';

// Legacy Form: CSCI H6 Modul A (1FAIpQLSeictRhQ5MXVG-DhZcMc7hRk8tHUAWsMsrrCpNZbTY4fSxG5g)
export const LEGACY_GFORM_ENTRY_IDS: GFormEntryIds = {
  namaLengkap: 'entry.205349234',
  nik: 'entry.49005209',
  cabang: 'entry.1399581306',
  namaToko: 'entry.149171947',
  kodeToko: 'entry.997612142',
  jabatan: 'entry.2063893036',
  tanggalTest: 'entry.2048644142',
  jenisTest: 'entry.578389698',
  questions: {
    1: 'entry.803534099',
    2: 'entry.1645036718',
    3: 'entry.1843202799',
    4: 'entry.390995522',
    5: 'entry.1283470596',
    6: 'entry.2075241481',
    7: 'entry.1079212932',
    8: 'entry.903750346',
    9: 'entry.1751990565',
    10: 'entry.476677321',
    11: 'entry.1878333472',
    12: 'entry.1151811125',
    13: 'entry.2146043607',
    14: 'entry.1954368537',
    15: 'entry.2039919471',
    16: 'entry.449698189',
    17: 'entry.977996834',
    18: 'entry.635741623',
    19: 'entry.1568179574',
    20: 'entry.187832786',
  },
};

// Form: SOAL TEST CSCI TYPE A PRODSUS MODUL A (FOOD SAFETY, SOSIS GRILL, RTE CHILLED/FROZEN, STEAM FOOD)
// ID: 1FAIpQLSc67M2SnYU4s08ADO_jXWQAop-x1_qGQACA6OG8AqrUMxkYGg
export const PRODSUS_MODUL_A_ENTRY_IDS: GFormEntryIds = {
  formTitle: 'SOAL TEST CSCI TYPE A PRODSUS MODUL A (FOOD SAFETY SOSIS, RTE CHILLED & FROZEN FOOD, STEAM FOOD)',
  pageCount: 5,
  namaLengkap: 'entry.205349234',
  nik: 'entry.49005209',
  cabang: 'entry.1399581306',
  namaToko: 'entry.149171947',
  kodeToko: 'entry.997612142',
  jabatan: 'entry.2063893036',
  tanggalTest: 'entry.2048644142',
  jenisTest: 'entry.578389698',
  jabatanOptions: ['CALON STORE CREW BOY (SCB)', 'CALON STORE CREW GRIL (SCG)'],
  jenisTestOptions: ['PRE TEST', 'POST TEST', 'REMEDIAL 1', 'REMEDIAL 2'],
  questions: {
    1: 'entry.803534099',
    2: 'entry.1271391936',
    3: 'entry.467025045',
    4: 'entry.1774616687',
    5: 'entry.766928818',
    6: 'entry.735394936',
    7: 'entry.1645036718',
    8: 'entry.1843202799',
    9: 'entry.390995522',
    10: 'entry.1283470596',
    11: 'entry.2075241481',
    12: 'entry.1079212932',
    13: 'entry.903750346',
    14: 'entry.1751990565',
    15: 'entry.476677321',
    16: 'entry.1878333472',
    17: 'entry.1151811125',
    18: 'entry.2146043607',
    19: 'entry.1954368537',
    20: 'entry.2039919471',
  },
};

export const KNOWN_GFORM_ENTRY_MAPS: Record<string, GFormEntryIds> = {
  '1FAIpQLSeictRhQ5MXVG-DhZcMc7hRk8tHUAWsMsrrCpNZbTY4fSxG5g': LEGACY_GFORM_ENTRY_IDS,
  '1FAIpQLSc67M2SnYU4s08ADO_jXWQAop-x1_qGQACA6OG8AqrUMxkYGg': PRODSUS_MODUL_A_ENTRY_IDS,
};

export const GFORM_ENTRY_IDS = LEGACY_GFORM_ENTRY_IDS;

export function extractGFormId(url?: string): string {
  if (!url) return '';
  const match = url.match(/\/forms\/d\/e\/([a-zA-Z0-9_-]+)/) || url.match(/\/forms\/d\/([a-zA-Z0-9_-]+)/);
  return match?.[1] || '';
}

export function normalizeGFormViewUrl(url: string): string {
  let clean = url.trim().replace(/\?.*$/, '').replace(/\/+$/, '');
  if (clean.endsWith('/formResponse')) {
    clean = clean.replace(/\/formResponse$/, '/viewform');
  } else if (clean.endsWith('/edit')) {
    clean = clean.replace(/\/edit$/, '/viewform');
  } else if (clean.includes('docs.google.com/forms') && !clean.endsWith('/viewform')) {
    clean = `${clean}/viewform`;
  }
  return clean;
}

export function saveLocalGFormEntryIds(formUrl: string, entryIds?: GFormEntryIds): void {
  try {
    if (!entryIds || !entryIds.questions || Object.keys(entryIds.questions).length === 0) return;
    const formId = extractGFormId(formUrl);
    localStorage.setItem(
      GFORM_ENTRIES_STORAGE_KEY,
      JSON.stringify({
        formId,
        formUrl: normalizeGFormViewUrl(formUrl),
        entryIds,
      })
    );
  } catch {}
}

export function getLocalGFormEntryIds(formUrl?: string): GFormEntryIds | undefined {
  try {
    const raw = localStorage.getItem(GFORM_ENTRIES_STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    if (!parsed?.entryIds?.questions) return undefined;
    const targetId = extractGFormId(formUrl);
    if (targetId && parsed.formId && targetId !== parsed.formId) {
      return undefined;
    }
    return parsed.entryIds as GFormEntryIds;
  } catch {
    return undefined;
  }
}

export function syncLocalGFormUrl(url?: string, entryIds?: GFormEntryIds): void {
  try {
    if (url && typeof url === 'string' && url.trim().startsWith('http') && url.includes('docs.google.com/forms')) {
      const clean = normalizeGFormViewUrl(url);
      if (clean.includes('1FAIpQLSfzDkuspFeo7AeQmTmrQbhk3Mpd6mP0Wtg3m119qL8z72QT9A')) {
        localStorage.removeItem(GFORM_STORAGE_KEY);
        localStorage.removeItem(GFORM_ENTRIES_STORAGE_KEY);
        return;
      }
      localStorage.setItem(GFORM_STORAGE_KEY, clean);
      if (entryIds && entryIds.questions && Object.keys(entryIds.questions).length > 0) {
        saveLocalGFormEntryIds(clean, entryIds);
      }
    }
  } catch {}
}

export function getCustomGFormUrl(overrideUrl?: string): string {
  if (overrideUrl && typeof overrideUrl === 'string' && overrideUrl.trim().startsWith('http') && overrideUrl.includes('docs.google.com/forms')) {
    const cleanOverride = normalizeGFormViewUrl(overrideUrl);
    if (!cleanOverride.includes('1FAIpQLSfzDkuspFeo7AeQmTmrQbhk3Mpd6mP0Wtg3m119qL8z72QT9A')) {
      return cleanOverride;
    }
  }
  try {
    const saved = localStorage.getItem(GFORM_STORAGE_KEY);
    if (saved && saved.trim().startsWith('http')) {
      const clean = normalizeGFormViewUrl(saved);
      // Clear out obsolete legacy form URLs
      if (clean.includes('1FAIpQLSfzDkuspFeo7AeQmTmrQbhk3Mpd6mP0Wtg3m119qL8z72QT9A')) {
        localStorage.removeItem(GFORM_STORAGE_KEY);
      } else {
        return clean;
      }
    }
    const rawConfig = localStorage.getItem('stm_exam_config');
    if (rawConfig) {
      const parsed = JSON.parse(rawConfig);
      if (parsed?.gformUrl && typeof parsed.gformUrl === 'string' && parsed.gformUrl.trim().startsWith('http')) {
        return normalizeGFormViewUrl(parsed.gformUrl);
      }
    }
  } catch {}
  return DEFAULT_GFORM_VIEW_URL;
}

export function resolveGFormEntryIds(viewUrl?: string, overrideEntryIds?: GFormEntryIds): GFormEntryIds {
  const activeUrl = viewUrl || getCustomGFormUrl();
  const formId = extractGFormId(activeUrl);

  // 1. Explicit override if valid and has questions
  if (overrideEntryIds && overrideEntryIds.questions && Object.keys(overrideEntryIds.questions).length > 0) {
    return overrideEntryIds;
  }

  // 2. Built-in known form mapping by Form ID (works offline / static / Vercel without backend)
  if (formId && KNOWN_GFORM_ENTRY_MAPS[formId]) {
    return KNOWN_GFORM_ENTRY_MAPS[formId];
  }

  // 3. Cached inspected entry IDs matching this formId
  const localEntries = getLocalGFormEntryIds(activeUrl);
  if (localEntries) {
    return localEntries;
  }

  // 4. Config cache entry IDs matching this formId
  try {
    const rawConfig = localStorage.getItem('stm_exam_config');
    if (rawConfig) {
      const parsed = JSON.parse(rawConfig);
      if (
        parsed?.gformEntryIds?.questions &&
        Object.keys(parsed.gformEntryIds.questions).length > 0 &&
        (!formId || extractGFormId(parsed.gformUrl) === formId)
      ) {
        return parsed.gformEntryIds as GFormEntryIds;
      }
    }
  } catch {}

  return GFORM_ENTRY_IDS;
}

export function getGFormResponseUrl(overrideUrl?: string): string {
  const viewUrl = getCustomGFormUrl(overrideUrl);
  if (viewUrl.includes('/viewform')) {
    return viewUrl.replace(/\/viewform.*$/, '/formResponse');
  }
  if (!viewUrl.endsWith('/formResponse')) {
    return viewUrl.replace(/\/$/, '') + '/formResponse';
  }
  return viewUrl;
}

export function saveCustomGFormUrl(url: string): { success: boolean; message: string; cleanUrl?: string } {
  try {
    const raw = url.trim();
    if (!raw || !raw.includes('docs.google.com/forms')) {
      return {
        success: false,
        message: 'Link Google Form tidak valid. Pastikan link diawali dengan https://docs.google.com/forms/...',
      };
    }
    const clean = normalizeGFormViewUrl(raw);
    localStorage.setItem(GFORM_STORAGE_KEY, clean);
    return {
      success: true,
      cleanUrl: clean,
      message: 'Link Google Form baru berhasil disimpan dan diterapkan!',
    };
  } catch (e: any) {
    return {
      success: false,
      message: e.message || 'Gagal menyimpan link Google Form',
    };
  }
}

export async function inspectGFormEntries(url: string): Promise<{
  success: boolean;
  entryIds?: GFormEntryIds;
  formTitle?: string;
  questionCount?: number;
  message?: string;
}> {
  const cleanUrl = normalizeGFormViewUrl(url);
  const formId = extractGFormId(cleanUrl);

  // 1. Try server-side auto-inspector first (reads live FB_PUBLIC_LOAD_DATA_ from Google Form HTML)
  try {
    const res = await fetch('/api/gform/inspect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: cleanUrl }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.entryIds && Object.keys(data.entryIds.questions || {}).length > 0) {
        saveLocalGFormEntryIds(cleanUrl, data.entryIds);
        return {
          success: true,
          entryIds: data.entryIds,
          formTitle: data.formTitle || data.entryIds.formTitle,
          questionCount: data.questionCount || Object.keys(data.entryIds.questions).length,
          message: data.message,
        };
      }
    }
  } catch {
    // Server inspector unreachable (e.g. static deploy) -> fall back to known maps
  }

  // 2. Fallback to built-in known form map
  if (formId && KNOWN_GFORM_ENTRY_MAPS[formId]) {
    const known = KNOWN_GFORM_ENTRY_MAPS[formId];
    saveLocalGFormEntryIds(cleanUrl, known);
    return {
      success: true,
      entryIds: known,
      formTitle: known.formTitle,
      questionCount: Object.keys(known.questions).length,
      message: 'Struktur pertanyaan Google Form berhasil dikenali.',
    };
  }

  return {
    success: false,
    message: 'Tidak dapat membaca struktur entry ID secara otomatis; menggunakan pemetaan standar.',
  };
}

export function resetCustomGFormUrl(): void {
  try {
    localStorage.removeItem(GFORM_STORAGE_KEY);
    localStorage.removeItem(GFORM_ENTRIES_STORAGE_KEY);
  } catch {}
}

/**
 * Map raw participant jabatan to Google Form options
 */
export function mapJabatanToGForm(jabatan?: string, availableOptions?: string[]): string {
  const clean = (jabatan || '').toUpperCase();
  const isGirl =
    clean.includes('GRIL') ||
    clean.includes('GIRL') ||
    clean.includes('SCG') ||
    clean.includes('PEREMPUAN') ||
    clean.includes('WANITA');

  if (availableOptions && availableOptions.length > 0) {
    const matched = availableOptions.find((opt) => {
      const upper = opt.toUpperCase();
      return isGirl
        ? upper.includes('GRIL') || upper.includes('GIRL') || upper.includes('SCG')
        : upper.includes('BOY') || upper.includes('SCB');
    });
    if (matched) return matched;
  }

  return isGirl ? 'CALON STORE CREW GRIL (SCG)' : 'CALON STORE CREW BOY (SCB)';
}

/**
 * Map exam type to Google Form options:
 * ["PRE TEST", "POST TEST", "REMEDIAL 1", "REMEDIAL 2"]
 */
export function mapJenisTestToGForm(tipeUjian?: string, availableOptions?: string[]): string {
  const clean = (tipeUjian || '').toUpperCase();
  let target = 'POST TEST';
  if (clean.includes('PRE')) target = 'PRE TEST';
  else if (clean.includes('REMEDIAL 1')) target = 'REMEDIAL 1';
  else if (clean.includes('REMEDIAL 2')) target = 'REMEDIAL 2';

  if (availableOptions && availableOptions.length > 0) {
    const exact = availableOptions.find((o) => o.toUpperCase().trim() === target);
    if (exact) return exact;
    const partial = availableOptions.find((o) => o.toUpperCase().includes(target.split(' ')[0]));
    if (partial) return partial;
  }

  return target;
}

/**
 * Builds the URLSearchParams entries for Google Form prefill and submission
 */
export function buildGFormParams(
  result: ExamResult,
  overrideGFormUrl?: string,
  overrideEntryIds?: GFormEntryIds
): URLSearchParams {
  const params = new URLSearchParams();
  const viewUrl = getCustomGFormUrl(overrideGFormUrl);
  const entryIds = resolveGFormEntryIds(viewUrl, overrideEntryIds);

  // Basic Info
  if (entryIds.namaLengkap) params.append(entryIds.namaLengkap, result.nama || '-');
  if (entryIds.nik) params.append(entryIds.nik, String(result.nik || '').trim());
  if (entryIds.cabang) params.append(entryIds.cabang, 'SBY');
  if (entryIds.namaToko) params.append(entryIds.namaToko, result.namaToko || 'Training Center');
  if (entryIds.kodeToko) params.append(entryIds.kodeToko, result.kodeToko || 'TC');
  if (entryIds.jabatan) params.append(entryIds.jabatan, mapJabatanToGForm(result.jabatan, entryIds.jabatanOptions));

  // Date
  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  if (entryIds.tanggalTest) {
    params.append(`${entryIds.tanggalTest}_year`, year);
    params.append(`${entryIds.tanggalTest}_month`, month);
    params.append(`${entryIds.tanggalTest}_day`, day);
    params.append(entryIds.tanggalTest, `${year}-${month}-${day}`);
  }

  // Jenis Test
  if (entryIds.jenisTest) {
    params.append(entryIds.jenisTest, mapJenisTestToGForm(result.tipeUjian, entryIds.jenisTestOptions));
  }

  // Extract answers map from either jawabanPerSoal or detailJawaban
  const ansMap: Record<number, string> = {};
  if (result.jawabanPerSoal && typeof result.jawabanPerSoal === 'object') {
    Object.entries(result.jawabanPerSoal).forEach(([k, v]) => {
      const num = parseInt(k, 10);
      if (!isNaN(num) && v) {
        ansMap[num] = String(v).trim().toUpperCase();
      }
    });
  }
  if (Object.keys(ansMap).length === 0 && result.detailJawaban) {
    let raw = String(result.detailJawaban);
    const pipeIdx = raw.indexOf('|');
    if (pipeIdx > -1) raw = raw.substring(pipeIdx + 1);
    const pairs = raw.split(',');
    pairs.forEach((pair) => {
      const parts = pair.trim().split(':');
      if (parts.length >= 2) {
        const num = parseInt(parts[0].trim(), 10);
        const choice = parts[1].trim().toUpperCase();
        if (!isNaN(num) && choice) {
          ansMap[num] = choice;
        }
      }
    });
  }

  // Fill Answers dynamically for all mapped question numbers (1..N)
  const questionNums = Object.keys(entryIds.questions || {})
    .map((n) => parseInt(n, 10))
    .filter((n) => !isNaN(n))
    .sort((a, b) => a - b);

  for (const q of questionNums) {
    const entryKey = entryIds.questions[q];
    if (entryKey) {
      let rawAns = (ansMap[q] || '').toUpperCase().trim();
      if (!['A', 'B', 'C', 'D', 'E'].includes(rawAns)) {
        rawAns = 'A'; // Google Form radio button requires a valid choice
      }
      params.append(entryKey, rawAns);
    }
  }

  return params;
}

/**
 * Generate a prefilled URL for the Google Form so user/admin can open it in new tab or copy link
 */
export function getPrefilledGFormUrl(
  result: ExamResult,
  overrideGFormUrl?: string,
  overrideEntryIds?: GFormEntryIds
): string {
  const viewUrl = getCustomGFormUrl(overrideGFormUrl);
  const params = buildGFormParams(result, viewUrl, overrideEntryIds);
  return `${viewUrl}?usp=pp_url&${params.toString()}`;
}

/**
 * Submit participant result directly to Google Form
 */
export async function submitToGoogleForm(
  result: ExamResult,
  overrideGFormUrl?: string,
  overrideEntryIds?: GFormEntryIds
): Promise<{
  success: boolean;
  message: string;
}> {
  const viewUrl = getCustomGFormUrl(overrideGFormUrl);
  const entryIds = resolveGFormEntryIds(viewUrl, overrideEntryIds);

  // 1. Try server-side proxy first (bypasses CORS completely and verifies 200 OK)
  try {
    const customResponseUrl = getGFormResponseUrl(viewUrl);
    const serverRes = await fetch('/api/gform/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ result, responseUrl: customResponseUrl, entryIds }),
    });

    if (serverRes.ok) {
      const data = await serverRes.json();
      if (data.success) {
        return {
          success: true,
          message: data.message || 'Jawaban berhasil dikirim ke Google Form!',
        };
      }
    }
  } catch (err) {
    console.warn('[GForm] Server proxy submit failed, trying direct fallback:', err);
  }

  // 2. Direct client fallback with no-cors
  try {
    const params = buildGFormParams(result, viewUrl, entryIds);
    if (entryIds.pageCount && entryIds.pageCount > 1) {
      const pages = Array.from({ length: entryIds.pageCount }, (_, i) => i).join(',');
      params.append('pageHistory', pages);
    }
    const responseUrl = getGFormResponseUrl(viewUrl);
    await fetch(responseUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    return {
      success: true,
      message: 'Jawaban berhasil dikirim langsung ke Google Form!',
    };
  } catch (err: any) {
    console.error('[GForm] Direct submission failed:', err);
    return {
      success: false,
      message: err.message || 'Gagal mengirim ke Google Form.',
    };
  }
}
