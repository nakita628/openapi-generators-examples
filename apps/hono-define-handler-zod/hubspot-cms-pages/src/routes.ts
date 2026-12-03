import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbTestCreateRequestVNextSchema = z
  .object({
    contentId: z.string().meta({ description: 'ID of the object to test.', examples: [null] }),
    variationName: z
      .string()
      .meta({ description: 'Name of A/B test variation.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AbTestCreateRequestVNext = z.infer<typeof AbTestCreateRequestVNextSchema>

export const AbTestEndRequestVNextSchema = z
  .object({
    abTestId: z.string().meta({ description: 'ID of the test to end.', examples: [null] }),
    winnerId: z
      .string()
      .meta({ description: 'ID of the object to designate as the test winner.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AbTestEndRequestVNext = z.infer<typeof AbTestEndRequestVNextSchema>

export const AbTestRerunRequestVNextSchema = z
  .object({
    abTestId: z.string().meta({ description: 'ID of the test to rerun.', examples: [null] }),
    variationId: z
      .string()
      .meta({
        description: 'ID of the object to reactivate as a test variation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AbTestRerunRequestVNext = z.infer<typeof AbTestRerunRequestVNextSchema>

export const AngleSchema = z
  .object({
    units: z
      .enum(['DEGREES', 'GRADIANS', 'RADIANS', 'TURNS'])
      .meta({ description: 'The unit of measurement for the angle.', examples: [null] }),
    value: z
      .number()
      .meta({ description: 'The numerical representation of the angle.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type Angle = z.infer<typeof AngleSchema>

export const AttachToLangPrimaryRequestVNextSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'ID of the object to add to a multi-language group.',
        examples: [null],
      }),
    language: z
      .enum([
        'aa',
        'ab',
        'ae',
        'af',
        'af-na',
        'af-za',
        'agq',
        'agq-cm',
        'ak',
        'ak-gh',
        'am',
        'am-et',
        'an',
        'ann',
        'ann-ng',
        'ar',
        'ar-001',
        'ar-ae',
        'ar-bh',
        'ar-dj',
        'ar-dz',
        'ar-eg',
        'ar-eh',
        'ar-er',
        'ar-il',
        'ar-iq',
        'ar-jo',
        'ar-km',
        'ar-kw',
        'ar-lb',
        'ar-ly',
        'ar-ma',
        'ar-mr',
        'ar-om',
        'ar-ps',
        'ar-qa',
        'ar-sa',
        'ar-sd',
        'ar-so',
        'ar-ss',
        'ar-sy',
        'ar-td',
        'ar-tn',
        'ar-ye',
        'as',
        'as-in',
        'asa',
        'asa-tz',
        'ast',
        'ast-es',
        'av',
        'ay',
        'az',
        'az-az',
        'ba',
        'bal',
        'bal-pk',
        'bas',
        'bas-cm',
        'be',
        'be-by',
        'bem',
        'bem-zm',
        'bez',
        'bez-tz',
        'bg',
        'bg-bg',
        'bgc',
        'bgc-in',
        'bho',
        'bho-in',
        'bi',
        'blo',
        'blo-bj',
        'bm',
        'bm-ml',
        'bn',
        'bn-bd',
        'bn-in',
        'bo',
        'bo-cn',
        'bo-in',
        'br',
        'br-fr',
        'brx',
        'brx-in',
        'bs',
        'bs-ba',
        'ca',
        'ca-ad',
        'ca-es',
        'ca-fr',
        'ca-it',
        'ccp',
        'ccp-bd',
        'ccp-in',
        'ce',
        'ce-ru',
        'ceb',
        'ceb-ph',
        'cgg',
        'cgg-ug',
        'ch',
        'chr',
        'chr-us',
        'ckb',
        'ckb-iq',
        'ckb-ir',
        'co',
        'cr',
        'cs',
        'cs-cz',
        'csw',
        'csw-ca',
        'cu',
        'cu-ru',
        'cv',
        'cv-ru',
        'cy',
        'cy-gb',
        'da',
        'da-dk',
        'da-gl',
        'dav',
        'dav-ke',
        'de',
        'de-at',
        'de-be',
        'de-ch',
        'de-de',
        'de-gr',
        'de-it',
        'de-li',
        'de-lu',
        'dje',
        'dje-ne',
        'doi',
        'doi-in',
        'dsb',
        'dsb-de',
        'dua',
        'dua-cm',
        'dv',
        'dyo',
        'dyo-sn',
        'dz',
        'dz-bt',
        'ebu',
        'ebu-ke',
        'ee',
        'ee-gh',
        'ee-tg',
        'el',
        'el-cy',
        'el-gr',
        'en',
        'en-001',
        'en-150',
        'en-ae',
        'en-ag',
        'en-ai',
        'en-as',
        'en-at',
        'en-au',
        'en-bb',
        'en-be',
        'en-bi',
        'en-bm',
        'en-bs',
        'en-bw',
        'en-bz',
        'en-ca',
        'en-cc',
        'en-ch',
        'en-ck',
        'en-cm',
        'en-cn',
        'en-cx',
        'en-cy',
        'en-cz',
        'en-de',
        'en-dg',
        'en-dk',
        'en-dm',
        'en-ee',
        'en-eg',
        'en-er',
        'en-es',
        'en-fi',
        'en-fj',
        'en-fk',
        'en-fm',
        'en-fr',
        'en-gb',
        'en-gd',
        'en-gg',
        'en-gh',
        'en-gi',
        'en-gm',
        'en-gs',
        'en-gu',
        'en-gy',
        'en-hk',
        'en-hu',
        'en-id',
        'en-ie',
        'en-il',
        'en-im',
        'en-in',
        'en-io',
        'en-it',
        'en-je',
        'en-jm',
        'en-ke',
        'en-ki',
        'en-kn',
        'en-ky',
        'en-lc',
        'en-lr',
        'en-ls',
        'en-lu',
        'en-mg',
        'en-mh',
        'en-mo',
        'en-mp',
        'en-ms',
        'en-mt',
        'en-mu',
        'en-mv',
        'en-mw',
        'en-mx',
        'en-my',
        'en-na',
        'en-nf',
        'en-ng',
        'en-nl',
        'en-no',
        'en-nr',
        'en-nu',
        'en-nz',
        'en-pg',
        'en-ph',
        'en-pk',
        'en-pl',
        'en-pn',
        'en-pr',
        'en-pt',
        'en-pw',
        'en-ro',
        'en-rw',
        'en-sb',
        'en-sc',
        'en-sd',
        'en-se',
        'en-sg',
        'en-sh',
        'en-si',
        'en-sk',
        'en-sl',
        'en-ss',
        'en-sx',
        'en-sz',
        'en-tc',
        'en-th',
        'en-tk',
        'en-tn',
        'en-to',
        'en-tt',
        'en-tv',
        'en-tz',
        'en-ug',
        'en-um',
        'en-us',
        'en-vc',
        'en-vg',
        'en-vi',
        'en-vn',
        'en-vu',
        'en-ws',
        'en-za',
        'en-zm',
        'en-zw',
        'eo',
        'eo-001',
        'es',
        'es-419',
        'es-ar',
        'es-bo',
        'es-br',
        'es-bz',
        'es-cl',
        'es-co',
        'es-cr',
        'es-cu',
        'es-do',
        'es-ea',
        'es-ec',
        'es-es',
        'es-gq',
        'es-gt',
        'es-hn',
        'es-ic',
        'es-mx',
        'es-ni',
        'es-pa',
        'es-pe',
        'es-ph',
        'es-pr',
        'es-py',
        'es-sv',
        'es-us',
        'es-uy',
        'es-ve',
        'et',
        'et-ee',
        'eu',
        'eu-es',
        'ewo',
        'ewo-cm',
        'fa',
        'fa-af',
        'fa-ir',
        'ff',
        'ff-bf',
        'ff-cm',
        'ff-gh',
        'ff-gm',
        'ff-gn',
        'ff-gw',
        'ff-lr',
        'ff-mr',
        'ff-ne',
        'ff-ng',
        'ff-sl',
        'ff-sn',
        'fi',
        'fi-fi',
        'fil',
        'fil-ph',
        'fj',
        'fo',
        'fo-dk',
        'fo-fo',
        'fr',
        'fr-be',
        'fr-bf',
        'fr-bi',
        'fr-bj',
        'fr-bl',
        'fr-ca',
        'fr-cd',
        'fr-cf',
        'fr-cg',
        'fr-ch',
        'fr-ci',
        'fr-cm',
        'fr-dj',
        'fr-dz',
        'fr-fr',
        'fr-ga',
        'fr-gf',
        'fr-gn',
        'fr-gp',
        'fr-gq',
        'fr-ht',
        'fr-km',
        'fr-lu',
        'fr-ma',
        'fr-mc',
        'fr-mf',
        'fr-mg',
        'fr-ml',
        'fr-mq',
        'fr-mr',
        'fr-mu',
        'fr-nc',
        'fr-ne',
        'fr-pf',
        'fr-pm',
        'fr-re',
        'fr-rw',
        'fr-sc',
        'fr-sn',
        'fr-sy',
        'fr-td',
        'fr-tg',
        'fr-tn',
        'fr-vu',
        'fr-wf',
        'fr-yt',
        'frr',
        'frr-de',
        'fur',
        'fur-it',
        'fy',
        'fy-nl',
        'ga',
        'ga-gb',
        'ga-ie',
        'gaa',
        'gaa-gh',
        'gd',
        'gd-gb',
        'gl',
        'gl-es',
        'gn',
        'gsw',
        'gsw-ch',
        'gsw-fr',
        'gsw-li',
        'gu',
        'gu-in',
        'guz',
        'guz-ke',
        'gv',
        'gv-im',
        'ha',
        'ha-gh',
        'ha-ne',
        'ha-ng',
        'haw',
        'haw-us',
        'he',
        'he-il',
        'he-il',
        'hi',
        'hi-in',
        'hmn',
        'ho',
        'hr',
        'hr-ba',
        'hr-hr',
        'hsb',
        'hsb-de',
        'ht',
        'ht-ht',
        'hu',
        'hu-hu',
        'hy',
        'hy-am',
        'hz',
        'ia',
        'ia-001',
        'id',
        'id-id',
        'ie',
        'ie-ee',
        'ig',
        'ig-ng',
        'ii',
        'ii-cn',
        'ik',
        'io',
        'is',
        'is-is',
        'it',
        'it-ch',
        'it-it',
        'it-sm',
        'it-va',
        'iu',
        'ja',
        'ja-jp',
        'jgo',
        'jgo-cm',
        'jmc',
        'jmc-tz',
        'jv',
        'jv-id',
        'ka',
        'ka-ge',
        'kab',
        'kab-dz',
        'kam',
        'kam-ke',
        'kar',
        'kde',
        'kde-tz',
        'kea',
        'kea-cv',
        'kg',
        'kgp',
        'kgp-br',
        'kh',
        'khq',
        'khq-ml',
        'ki',
        'ki-ke',
        'kj',
        'kk',
        'kk-kz',
        'kkj',
        'kkj-cm',
        'kl',
        'kl-gl',
        'kln',
        'kln-ke',
        'km',
        'km-kh',
        'kn',
        'kn-in',
        'ko',
        'ko-cn',
        'ko-kp',
        'ko-kr',
        'kok',
        'kok-in',
        'kr',
        'ks',
        'ks-in',
        'ksb',
        'ksb-tz',
        'ksf',
        'ksf-cm',
        'ksh',
        'ksh-de',
        'ku',
        'ku-tr',
        'kv',
        'kw',
        'kw-gb',
        'kxv',
        'kxv-in',
        'ky',
        'ky-kg',
        'la',
        'lag',
        'lag-tz',
        'lb',
        'lb-lu',
        'lg',
        'lg-ug',
        'li',
        'lij',
        'lij-it',
        'lkt',
        'lkt-us',
        'lmo',
        'lmo-it',
        'ln',
        'ln-ao',
        'ln-cd',
        'ln-cf',
        'ln-cg',
        'lo',
        'lo-la',
        'lrc',
        'lrc-iq',
        'lrc-ir',
        'lt',
        'lt-lt',
        'lu',
        'lu-cd',
        'luo',
        'luo-ke',
        'luy',
        'luy-ke',
        'lv',
        'lv-lv',
        'mai',
        'mai-in',
        'mas',
        'mas-ke',
        'mas-tz',
        'mdf',
        'mdf-ru',
        'mer',
        'mer-ke',
        'mfe',
        'mfe-mu',
        'mg',
        'mg-mg',
        'mgh',
        'mgh-mz',
        'mgo',
        'mgo-cm',
        'mh',
        'mi',
        'mi-nz',
        'mk',
        'mk-mk',
        'ml',
        'ml-in',
        'mn',
        'mn-mn',
        'mni',
        'mni-in',
        'mr',
        'mr-in',
        'ms',
        'ms-bn',
        'ms-id',
        'ms-my',
        'ms-sg',
        'mt',
        'mt-mt',
        'mua',
        'mua-cm',
        'my',
        'my-mm',
        'mzn',
        'mzn-ir',
        'na',
        'naq',
        'naq-na',
        'nb',
        'nb-no',
        'nb-sj',
        'nd',
        'nd-zw',
        'nds',
        'nds-de',
        'nds-nl',
        'ne',
        'ne-in',
        'ne-np',
        'ng',
        'nl',
        'nl-aw',
        'nl-be',
        'nl-bq',
        'nl-ch',
        'nl-cw',
        'nl-lu',
        'nl-nl',
        'nl-sr',
        'nl-sx',
        'nmg',
        'nmg-cm',
        'nn',
        'nn-no',
        'nnh',
        'nnh-cm',
        'no',
        'no-no',
        'nqo',
        'nqo-gn',
        'nr',
        'nso',
        'nso-za',
        'nus',
        'nus-ss',
        'nv',
        'ny',
        'nyn',
        'nyn-ug',
        'oc',
        'oc-es',
        'oc-fr',
        'oj',
        'om',
        'om-et',
        'om-ke',
        'or',
        'or-in',
        'os',
        'os-ge',
        'os-ru',
        'pa',
        'pa-in',
        'pa-pk',
        'pcm',
        'pcm-ng',
        'pi',
        'pis',
        'pis-sb',
        'pl',
        'pl-pl',
        'prg',
        'prg-001',
        'ps',
        'ps-af',
        'ps-pk',
        'pt',
        'pt-ao',
        'pt-br',
        'pt-ch',
        'pt-cv',
        'pt-gq',
        'pt-gw',
        'pt-lu',
        'pt-mo',
        'pt-mz',
        'pt-pt',
        'pt-st',
        'pt-tl',
        'qu',
        'qu-bo',
        'qu-ec',
        'qu-pe',
        'raj',
        'raj-in',
        'rm',
        'rm-ch',
        'rn',
        'rn-bi',
        'ro',
        'ro-md',
        'ro-ro',
        'rof',
        'rof-tz',
        'ru',
        'ru-by',
        'ru-kg',
        'ru-kz',
        'ru-md',
        'ru-ru',
        'ru-ua',
        'rw',
        'rw-rw',
        'rwk',
        'rwk-tz',
        'sa',
        'sa-in',
        'sah',
        'sah-ru',
        'saq',
        'saq-ke',
        'sat',
        'sat-in',
        'sbp',
        'sbp-tz',
        'sc',
        'sc-it',
        'sd',
        'sd-in',
        'sd-pk',
        'se',
        'se-fi',
        'se-no',
        'se-se',
        'seh',
        'seh-mz',
        'ses',
        'ses-ml',
        'sg',
        'sg-cf',
        'shi',
        'shi-ma',
        'si',
        'si-lk',
        'sk',
        'sk-sk',
        'sl',
        'sl-si',
        'sm',
        'smn',
        'smn-fi',
        'sms',
        'sms-fi',
        'sn',
        'sn-zw',
        'so',
        'so-dj',
        'so-et',
        'so-ke',
        'so-so',
        'sq',
        'sq-al',
        'sq-mk',
        'sq-xk',
        'sr',
        'sr-ba',
        'sr-cs',
        'sr-me',
        'sr-rs',
        'sr-xk',
        'ss',
        'st',
        'st-ls',
        'st-za',
        'su',
        'su-id',
        'sv',
        'sv-ax',
        'sv-fi',
        'sv-se',
        'sw',
        'sw-cd',
        'sw-ke',
        'sw-tz',
        'sw-ug',
        'sy',
        'syr',
        'syr-iq',
        'syr-sy',
        'szl',
        'szl-pl',
        'ta',
        'ta-in',
        'ta-lk',
        'ta-my',
        'ta-sg',
        'te',
        'te-in',
        'teo',
        'teo-ke',
        'teo-ug',
        'tg',
        'tg-tj',
        'th',
        'th-th',
        'ti',
        'ti-er',
        'ti-et',
        'tk',
        'tk-tm',
        'tl',
        'tn',
        'tn-bw',
        'tn-za',
        'to',
        'to-to',
        'tok',
        'tok-001',
        'tr',
        'tr-cy',
        'tr-tr',
        'ts',
        'tt',
        'tt-ru',
        'tw',
        'twq',
        'twq-ne',
        'ty',
        'tzm',
        'tzm-ma',
        'ug',
        'ug-cn',
        'uk',
        'uk-ua',
        'ur',
        'ur-in',
        'ur-pk',
        'uz',
        'uz-af',
        'uz-uz',
        'vai',
        'vai-lr',
        've',
        'vec',
        'vec-it',
        'vi',
        'vi-vn',
        'vmw',
        'vmw-mz',
        'vo',
        'vo-001',
        'vun',
        'vun-tz',
        'wa',
        'wae',
        'wae-ch',
        'wo',
        'wo-sn',
        'xh',
        'xh-za',
        'xnr',
        'xnr-in',
        'xog',
        'xog-ug',
        'yav',
        'yav-cm',
        'yi',
        'yi',
        'yi-001',
        'yi-ua',
        'yo',
        'yo-bj',
        'yo-ng',
        'yrl',
        'yrl-br',
        'yrl-co',
        'yrl-ve',
        'yue',
        'yue-cn',
        'yue-hk',
        'yue-mo',
        'za',
        'za-cn',
        'zgh',
        'zgh-ma',
        'zh',
        'zh-cn',
        'zh-hans',
        'zh-hant',
        'zh-hk',
        'zh-mo',
        'zh-my',
        'zh-sg',
        'zh-tw',
        'zu',
        'zu-za',
      ])
      .meta({
        description: 'Designated language of the object to add to a multi-language group.',
        examples: [null],
      }),
    primaryId: z
      .string()
      .meta({
        description: 'ID of primary language object in multi-language group.',
        examples: [null],
      }),
    primaryLanguage: z
      .enum([
        'aa',
        'ab',
        'ae',
        'af',
        'af-na',
        'af-za',
        'agq',
        'agq-cm',
        'ak',
        'ak-gh',
        'am',
        'am-et',
        'an',
        'ann',
        'ann-ng',
        'ar',
        'ar-001',
        'ar-ae',
        'ar-bh',
        'ar-dj',
        'ar-dz',
        'ar-eg',
        'ar-eh',
        'ar-er',
        'ar-il',
        'ar-iq',
        'ar-jo',
        'ar-km',
        'ar-kw',
        'ar-lb',
        'ar-ly',
        'ar-ma',
        'ar-mr',
        'ar-om',
        'ar-ps',
        'ar-qa',
        'ar-sa',
        'ar-sd',
        'ar-so',
        'ar-ss',
        'ar-sy',
        'ar-td',
        'ar-tn',
        'ar-ye',
        'as',
        'as-in',
        'asa',
        'asa-tz',
        'ast',
        'ast-es',
        'av',
        'ay',
        'az',
        'az-az',
        'ba',
        'bal',
        'bal-pk',
        'bas',
        'bas-cm',
        'be',
        'be-by',
        'bem',
        'bem-zm',
        'bez',
        'bez-tz',
        'bg',
        'bg-bg',
        'bgc',
        'bgc-in',
        'bho',
        'bho-in',
        'bi',
        'blo',
        'blo-bj',
        'bm',
        'bm-ml',
        'bn',
        'bn-bd',
        'bn-in',
        'bo',
        'bo-cn',
        'bo-in',
        'br',
        'br-fr',
        'brx',
        'brx-in',
        'bs',
        'bs-ba',
        'ca',
        'ca-ad',
        'ca-es',
        'ca-fr',
        'ca-it',
        'ccp',
        'ccp-bd',
        'ccp-in',
        'ce',
        'ce-ru',
        'ceb',
        'ceb-ph',
        'cgg',
        'cgg-ug',
        'ch',
        'chr',
        'chr-us',
        'ckb',
        'ckb-iq',
        'ckb-ir',
        'co',
        'cr',
        'cs',
        'cs-cz',
        'csw',
        'csw-ca',
        'cu',
        'cu-ru',
        'cv',
        'cv-ru',
        'cy',
        'cy-gb',
        'da',
        'da-dk',
        'da-gl',
        'dav',
        'dav-ke',
        'de',
        'de-at',
        'de-be',
        'de-ch',
        'de-de',
        'de-gr',
        'de-it',
        'de-li',
        'de-lu',
        'dje',
        'dje-ne',
        'doi',
        'doi-in',
        'dsb',
        'dsb-de',
        'dua',
        'dua-cm',
        'dv',
        'dyo',
        'dyo-sn',
        'dz',
        'dz-bt',
        'ebu',
        'ebu-ke',
        'ee',
        'ee-gh',
        'ee-tg',
        'el',
        'el-cy',
        'el-gr',
        'en',
        'en-001',
        'en-150',
        'en-ae',
        'en-ag',
        'en-ai',
        'en-as',
        'en-at',
        'en-au',
        'en-bb',
        'en-be',
        'en-bi',
        'en-bm',
        'en-bs',
        'en-bw',
        'en-bz',
        'en-ca',
        'en-cc',
        'en-ch',
        'en-ck',
        'en-cm',
        'en-cn',
        'en-cx',
        'en-cy',
        'en-cz',
        'en-de',
        'en-dg',
        'en-dk',
        'en-dm',
        'en-ee',
        'en-eg',
        'en-er',
        'en-es',
        'en-fi',
        'en-fj',
        'en-fk',
        'en-fm',
        'en-fr',
        'en-gb',
        'en-gd',
        'en-gg',
        'en-gh',
        'en-gi',
        'en-gm',
        'en-gs',
        'en-gu',
        'en-gy',
        'en-hk',
        'en-hu',
        'en-id',
        'en-ie',
        'en-il',
        'en-im',
        'en-in',
        'en-io',
        'en-it',
        'en-je',
        'en-jm',
        'en-ke',
        'en-ki',
        'en-kn',
        'en-ky',
        'en-lc',
        'en-lr',
        'en-ls',
        'en-lu',
        'en-mg',
        'en-mh',
        'en-mo',
        'en-mp',
        'en-ms',
        'en-mt',
        'en-mu',
        'en-mv',
        'en-mw',
        'en-mx',
        'en-my',
        'en-na',
        'en-nf',
        'en-ng',
        'en-nl',
        'en-no',
        'en-nr',
        'en-nu',
        'en-nz',
        'en-pg',
        'en-ph',
        'en-pk',
        'en-pl',
        'en-pn',
        'en-pr',
        'en-pt',
        'en-pw',
        'en-ro',
        'en-rw',
        'en-sb',
        'en-sc',
        'en-sd',
        'en-se',
        'en-sg',
        'en-sh',
        'en-si',
        'en-sk',
        'en-sl',
        'en-ss',
        'en-sx',
        'en-sz',
        'en-tc',
        'en-th',
        'en-tk',
        'en-tn',
        'en-to',
        'en-tt',
        'en-tv',
        'en-tz',
        'en-ug',
        'en-um',
        'en-us',
        'en-vc',
        'en-vg',
        'en-vi',
        'en-vn',
        'en-vu',
        'en-ws',
        'en-za',
        'en-zm',
        'en-zw',
        'eo',
        'eo-001',
        'es',
        'es-419',
        'es-ar',
        'es-bo',
        'es-br',
        'es-bz',
        'es-cl',
        'es-co',
        'es-cr',
        'es-cu',
        'es-do',
        'es-ea',
        'es-ec',
        'es-es',
        'es-gq',
        'es-gt',
        'es-hn',
        'es-ic',
        'es-mx',
        'es-ni',
        'es-pa',
        'es-pe',
        'es-ph',
        'es-pr',
        'es-py',
        'es-sv',
        'es-us',
        'es-uy',
        'es-ve',
        'et',
        'et-ee',
        'eu',
        'eu-es',
        'ewo',
        'ewo-cm',
        'fa',
        'fa-af',
        'fa-ir',
        'ff',
        'ff-bf',
        'ff-cm',
        'ff-gh',
        'ff-gm',
        'ff-gn',
        'ff-gw',
        'ff-lr',
        'ff-mr',
        'ff-ne',
        'ff-ng',
        'ff-sl',
        'ff-sn',
        'fi',
        'fi-fi',
        'fil',
        'fil-ph',
        'fj',
        'fo',
        'fo-dk',
        'fo-fo',
        'fr',
        'fr-be',
        'fr-bf',
        'fr-bi',
        'fr-bj',
        'fr-bl',
        'fr-ca',
        'fr-cd',
        'fr-cf',
        'fr-cg',
        'fr-ch',
        'fr-ci',
        'fr-cm',
        'fr-dj',
        'fr-dz',
        'fr-fr',
        'fr-ga',
        'fr-gf',
        'fr-gn',
        'fr-gp',
        'fr-gq',
        'fr-ht',
        'fr-km',
        'fr-lu',
        'fr-ma',
        'fr-mc',
        'fr-mf',
        'fr-mg',
        'fr-ml',
        'fr-mq',
        'fr-mr',
        'fr-mu',
        'fr-nc',
        'fr-ne',
        'fr-pf',
        'fr-pm',
        'fr-re',
        'fr-rw',
        'fr-sc',
        'fr-sn',
        'fr-sy',
        'fr-td',
        'fr-tg',
        'fr-tn',
        'fr-vu',
        'fr-wf',
        'fr-yt',
        'frr',
        'frr-de',
        'fur',
        'fur-it',
        'fy',
        'fy-nl',
        'ga',
        'ga-gb',
        'ga-ie',
        'gaa',
        'gaa-gh',
        'gd',
        'gd-gb',
        'gl',
        'gl-es',
        'gn',
        'gsw',
        'gsw-ch',
        'gsw-fr',
        'gsw-li',
        'gu',
        'gu-in',
        'guz',
        'guz-ke',
        'gv',
        'gv-im',
        'ha',
        'ha-gh',
        'ha-ne',
        'ha-ng',
        'haw',
        'haw-us',
        'he',
        'he-il',
        'hi',
        'hi-in',
        'hmn',
        'ho',
        'hr',
        'hr-ba',
        'hr-hr',
        'hsb',
        'hsb-de',
        'ht',
        'ht-ht',
        'hu',
        'hu-hu',
        'hy',
        'hy-am',
        'hz',
        'ia',
        'ia-001',
        'id',
        'id-id',
        'ie',
        'ie-ee',
        'ig',
        'ig-ng',
        'ii',
        'ii-cn',
        'ik',
        'io',
        'is',
        'is-is',
        'it',
        'it-ch',
        'it-it',
        'it-sm',
        'it-va',
        'iu',
        'ja',
        'ja-jp',
        'jgo',
        'jgo-cm',
        'jmc',
        'jmc-tz',
        'jv',
        'jv-id',
        'ka',
        'ka-ge',
        'kab',
        'kab-dz',
        'kam',
        'kam-ke',
        'kar',
        'kde',
        'kde-tz',
        'kea',
        'kea-cv',
        'kg',
        'kgp',
        'kgp-br',
        'kh',
        'khq',
        'khq-ml',
        'ki',
        'ki-ke',
        'kj',
        'kk',
        'kk-kz',
        'kkj',
        'kkj-cm',
        'kl',
        'kl-gl',
        'kln',
        'kln-ke',
        'km',
        'km-kh',
        'kn',
        'kn-in',
        'ko',
        'ko-cn',
        'ko-kp',
        'ko-kr',
        'kok',
        'kok-in',
        'kr',
        'ks',
        'ks-in',
        'ksb',
        'ksb-tz',
        'ksf',
        'ksf-cm',
        'ksh',
        'ksh-de',
        'ku',
        'ku-tr',
        'kv',
        'kw',
        'kw-gb',
        'kxv',
        'kxv-in',
        'ky',
        'ky-kg',
        'la',
        'lag',
        'lag-tz',
        'lb',
        'lb-lu',
        'lg',
        'lg-ug',
        'li',
        'lij',
        'lij-it',
        'lkt',
        'lkt-us',
        'lmo',
        'lmo-it',
        'ln',
        'ln-ao',
        'ln-cd',
        'ln-cf',
        'ln-cg',
        'lo',
        'lo-la',
        'lrc',
        'lrc-iq',
        'lrc-ir',
        'lt',
        'lt-lt',
        'lu',
        'lu-cd',
        'luo',
        'luo-ke',
        'luy',
        'luy-ke',
        'lv',
        'lv-lv',
        'mai',
        'mai-in',
        'mas',
        'mas-ke',
        'mas-tz',
        'mdf',
        'mdf-ru',
        'mer',
        'mer-ke',
        'mfe',
        'mfe-mu',
        'mg',
        'mg-mg',
        'mgh',
        'mgh-mz',
        'mgo',
        'mgo-cm',
        'mh',
        'mi',
        'mi-nz',
        'mk',
        'mk-mk',
        'ml',
        'ml-in',
        'mn',
        'mn-mn',
        'mni',
        'mni-in',
        'mr',
        'mr-in',
        'ms',
        'ms-bn',
        'ms-id',
        'ms-my',
        'ms-sg',
        'mt',
        'mt-mt',
        'mua',
        'mua-cm',
        'my',
        'my-mm',
        'mzn',
        'mzn-ir',
        'na',
        'naq',
        'naq-na',
        'nb',
        'nb-no',
        'nb-sj',
        'nd',
        'nd-zw',
        'nds',
        'nds-de',
        'nds-nl',
        'ne',
        'ne-in',
        'ne-np',
        'ng',
        'nl',
        'nl-aw',
        'nl-be',
        'nl-bq',
        'nl-ch',
        'nl-cw',
        'nl-lu',
        'nl-nl',
        'nl-sr',
        'nl-sx',
        'nmg',
        'nmg-cm',
        'nn',
        'nn-no',
        'nnh',
        'nnh-cm',
        'no',
        'no-no',
        'nqo',
        'nqo-gn',
        'nr',
        'nso',
        'nso-za',
        'nus',
        'nus-ss',
        'nv',
        'ny',
        'nyn',
        'nyn-ug',
        'oc',
        'oc-es',
        'oc-fr',
        'oj',
        'om',
        'om-et',
        'om-ke',
        'or',
        'or-in',
        'os',
        'os-ge',
        'os-ru',
        'pa',
        'pa-in',
        'pa-pk',
        'pcm',
        'pcm-ng',
        'pi',
        'pis',
        'pis-sb',
        'pl',
        'pl-pl',
        'prg',
        'prg-001',
        'ps',
        'ps-af',
        'ps-pk',
        'pt',
        'pt-ao',
        'pt-br',
        'pt-ch',
        'pt-cv',
        'pt-gq',
        'pt-gw',
        'pt-lu',
        'pt-mo',
        'pt-mz',
        'pt-pt',
        'pt-st',
        'pt-tl',
        'qu',
        'qu-bo',
        'qu-ec',
        'qu-pe',
        'raj',
        'raj-in',
        'rm',
        'rm-ch',
        'rn',
        'rn-bi',
        'ro',
        'ro-md',
        'ro-ro',
        'rof',
        'rof-tz',
        'ru',
        'ru-by',
        'ru-kg',
        'ru-kz',
        'ru-md',
        'ru-ru',
        'ru-ua',
        'rw',
        'rw-rw',
        'rwk',
        'rwk-tz',
        'sa',
        'sa-in',
        'sah',
        'sah-ru',
        'saq',
        'saq-ke',
        'sat',
        'sat-in',
        'sbp',
        'sbp-tz',
        'sc',
        'sc-it',
        'sd',
        'sd-in',
        'sd-pk',
        'se',
        'se-fi',
        'se-no',
        'se-se',
        'seh',
        'seh-mz',
        'ses',
        'ses-ml',
        'sg',
        'sg-cf',
        'shi',
        'shi-ma',
        'si',
        'si-lk',
        'sk',
        'sk-sk',
        'sl',
        'sl-si',
        'sm',
        'smn',
        'smn-fi',
        'sms',
        'sms-fi',
        'sn',
        'sn-zw',
        'so',
        'so-dj',
        'so-et',
        'so-ke',
        'so-so',
        'sq',
        'sq-al',
        'sq-mk',
        'sq-xk',
        'sr',
        'sr-ba',
        'sr-cs',
        'sr-me',
        'sr-rs',
        'sr-xk',
        'ss',
        'st',
        'st-ls',
        'st-za',
        'su',
        'su-id',
        'sv',
        'sv-ax',
        'sv-fi',
        'sv-se',
        'sw',
        'sw-cd',
        'sw-ke',
        'sw-tz',
        'sw-ug',
        'sy',
        'syr',
        'syr-iq',
        'syr-sy',
        'szl',
        'szl-pl',
        'ta',
        'ta-in',
        'ta-lk',
        'ta-my',
        'ta-sg',
        'te',
        'te-in',
        'teo',
        'teo-ke',
        'teo-ug',
        'tg',
        'tg-tj',
        'th',
        'th-th',
        'ti',
        'ti-er',
        'ti-et',
        'tk',
        'tk-tm',
        'tl',
        'tn',
        'tn-bw',
        'tn-za',
        'to',
        'to-to',
        'tok',
        'tok-001',
        'tr',
        'tr-cy',
        'tr-tr',
        'ts',
        'tt',
        'tt-ru',
        'tw',
        'twq',
        'twq-ne',
        'ty',
        'tzm',
        'tzm-ma',
        'ug',
        'ug-cn',
        'uk',
        'uk-ua',
        'ur',
        'ur-in',
        'ur-pk',
        'uz',
        'uz-af',
        'uz-uz',
        'vai',
        'vai-lr',
        've',
        'vec',
        'vec-it',
        'vi',
        'vi-vn',
        'vmw',
        'vmw-mz',
        'vo',
        'vo-001',
        'vun',
        'vun-tz',
        'wa',
        'wae',
        'wae-ch',
        'wo',
        'wo-sn',
        'xh',
        'xh-za',
        'xnr',
        'xnr-in',
        'xog',
        'xog-ug',
        'yav',
        'yav-cm',
        'yi',
        'yi-001',
        'yi-ua',
        'yo',
        'yo-bj',
        'yo-ng',
        'yrl',
        'yrl-br',
        'yrl-co',
        'yrl-ve',
        'yue',
        'yue-cn',
        'yue-hk',
        'yue-mo',
        'za',
        'za-cn',
        'zgh',
        'zgh-ma',
        'zh',
        'zh-cn',
        'zh-hans',
        'zh-hant',
        'zh-hk',
        'zh-mo',
        'zh-my',
        'zh-sg',
        'zh-tw',
        'zu',
        'zu-za',
      ])
      .meta({ description: 'Primary language of the multi-language group.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type AttachToLangPrimaryRequestVNext = z.infer<typeof AttachToLangPrimaryRequestVNextSchema>

export const BackgroundImageSchema = z
  .object({
    backgroundPosition: z
      .string()
      .meta({ description: 'Defines the position of the background image.', examples: [null] }),
    backgroundSize: z
      .string()
      .meta({ description: 'Specifies the size of the background image.', examples: [null] }),
    imageUrl: z
      .string()
      .meta({ description: 'The URL of the background image.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BackgroundImage = z.infer<typeof BackgroundImageSchema>

export const ContentFolderSchema = z
  .object({
    category: z
      .int32()
      .meta({
        description: 'The type of object this folder applies to. Should always be LANDING_PAGE.',
        examples: [null],
      }),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the content folder was created.',
        examples: [null],
      }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp (ISO8601 format) when this content folder was deleted.',
        examples: [null],
      }),
    id: z.string().meta({ description: 'The unique ID of the content folder.', examples: [null] }),
    name: z
      .string()
      .meta({
        description: 'The name of the folder which will show up in the app dashboard',
        examples: [null],
      }),
    parentFolderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the content folder this folder is nested under',
        examples: [null],
      }),
    updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the content folder was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContentFolder = z.infer<typeof ContentFolderSchema>

export const BatchInputContentFolderSchema = z
  .object({
    inputs: z
      .array(ContentFolderSchema)
      .meta({ description: 'Content folders to input.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchInputContentFolder = z.infer<typeof BatchInputContentFolderSchema>

export const BatchInputJsonNodeSchema = z
  .object({
    inputs: z
      .array(z.object({}).meta({ examples: [null] }))
      .meta({ description: 'JSON nodes to input.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchInputJsonNode = z.infer<typeof BatchInputJsonNodeSchema>

export const RGBAColorSchema = z
  .object({
    a: z.number().meta({ description: 'Alpha.', examples: [null] }),
    b: z.int32().meta({ description: 'Blue.', examples: [null] }),
    g: z.int32().meta({ description: 'Green.', examples: [null] }),
    r: z.int32().meta({ description: 'Red.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type RGBAColor = z.infer<typeof RGBAColorSchema>

export const ColorStopSchema = z.object({ color: RGBAColorSchema }).meta({ examples: [null] })

export type ColorStop = z.infer<typeof ColorStopSchema>

export const SideOrCornerSchema = z
  .object({
    horizontalSide: z
      .enum(['CENTER', 'LEFT', 'RIGHT'])
      .meta({ description: 'Specifies the horizontal side of an element.', examples: [null] }),
    verticalSide: z
      .enum(['BOTTOM', 'MIDDLE', 'TOP'])
      .meta({ description: 'Specifies the vertical side of an element.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type SideOrCorner = z.infer<typeof SideOrCornerSchema>

export const GradientSchema = z
  .object({
    angle: AngleSchema,
    colors: z
      .array(ColorStopSchema)
      .meta({
        description:
          'An array of color values that make up the gradient. Each color is applied in sequence to create the gradient effect.',
        examples: [null],
      }),
    sideOrCorner: SideOrCornerSchema,
  })
  .meta({ examples: [null] })

export type Gradient = z.infer<typeof GradientSchema>

export const SizeSchema = z
  .object({
    units: z
      .enum([
        'CH',
        'CM',
        'EM',
        'EX',
        'IN',
        'LH',
        'MM',
        'PC',
        'PERCENTAGE',
        'PT',
        'PX',
        'Q',
        'REM',
        'VH',
        'VMAX',
        'VMIN',
        'VW',
      ])
      .meta({
        description:
          "A string indicating the unit of measurement for the size value, such as 'pixels', 'inches', or 'centimeters'.",
        examples: [null],
      }),
    value: z
      .number()
      .meta({
        description:
          'A numerical value representing the size dimension of the object. The data type is a number.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type Size = z.infer<typeof SizeSchema>

export const MarginSchema = z
  .object({ bottom: SizeSchema, top: SizeSchema })
  .meta({ examples: [null] })

export type Margin = z.infer<typeof MarginSchema>

export const PaddingSchema = z
  .object({ bottom: SizeSchema, left: SizeSchema, right: SizeSchema, top: SizeSchema })
  .meta({ examples: [null] })

export type Padding = z.infer<typeof PaddingSchema>

export const BreakpointStylesSchema = z
  .object({
    hidden: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the element should be hidden at this breakpoint. A value of true means the element is not visible.',
        examples: [null],
      }),
    margin: MarginSchema,
    padding: PaddingSchema,
  })
  .meta({ examples: [null] })

export type BreakpointStyles = z.infer<typeof BreakpointStylesSchema>

export const StylesSchema = z
  .object({
    backgroundColor: RGBAColorSchema,
    backgroundGradient: GradientSchema,
    backgroundImage: BackgroundImageSchema,
    breakpointStyles: z
      .record(z.string(), BreakpointStylesSchema)
      .meta({
        description:
          'Contains style settings specific to different breakpoints. This property allows for responsive design adjustments based on screen size.',
        examples: [null],
      })
      .exactOptional(),
    flexboxPositioning: z
      .enum([
        'BOTTOM_CENTER',
        'BOTTOM_LEFT',
        'BOTTOM_RIGHT',
        'MIDDLE_CENTER',
        'MIDDLE_LEFT',
        'MIDDLE_RIGHT',
        'TOP_CENTER',
        'TOP_LEFT',
        'TOP_RIGHT',
      ])
      .meta({
        description: 'Indicates whether flexbox positioning is enabled for the section.',
        examples: [null],
      }),
    forceFullWidthSection: z
      .boolean()
      .meta({
        description: 'Determines if the section should be forced to full width.',
        examples: [null],
      }),
    maxWidthSectionCentering: z
      .int32()
      .meta({
        description: 'Defines the maximum width for centering the section.',
        examples: [null],
      }),
    verticalAlignment: z
      .enum(['BOTTOM', 'MIDDLE', 'TOP'])
      .meta({
        description: 'Specifies the vertical alignment of elements within the section.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type Styles = z.infer<typeof StylesSchema>

export const RowMetaDataSchema = z
  .object({
    cssClass: z
      .string()
      .meta({ description: 'The CSS class applied to the row metadata.', examples: [null] }),
    styles: StylesSchema,
  })
  .meta({ examples: [null] })

export type RowMetaData = z.infer<typeof RowMetaDataSchema>

type LayoutSectionType = {
  cells: LayoutSectionType[]
  cssClass: string
  cssId: string
  cssStyle: string
  label: string
  name: string
  params: { [key: string]: { [key: string]: unknown } }
  rowMetaData: z.infer<typeof RowMetaDataSchema>[]
  rows: { [key: string]: LayoutSectionType }[]
  styles: z.infer<typeof StylesSchema>
  type: string
  w: number
  x: number
}

export const LayoutSectionSchema: z.ZodType<LayoutSectionType> = z
  .object({
    cells: z
      .array(z.lazy(() => LayoutSectionSchema))
      .meta({
        description:
          'The individual cells within the section, each representing a distinct area for content placement.',
        examples: [null],
      }),
    cssClass: z
      .string()
      .meta({ description: 'The CSS class applied to the layout section.', examples: [null] }),
    cssId: z
      .string()
      .meta({ description: 'The CSS ID applied to the layout section.', examples: [null] }),
    cssStyle: z
      .string()
      .meta({ description: 'Custom CSS styles applied to the layout section.', examples: [null] }),
    label: z.string().meta({ description: 'The label for the layout section.', examples: [null] }),
    name: z.string().meta({ description: 'The internal name of the page.', examples: [null] }),
    params: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({ description: 'Parameters associated with the layout section.', examples: [null] }),
    rowMetaData: z
      .array(RowMetaDataSchema)
      .meta({
        description:
          'Metadata about the rows within the section, such as styling or configuration details.',
        examples: [null],
      }),
    rows: z
      .array(
        z
          .record(
            z.string(),
            z.lazy(() => LayoutSectionSchema),
          )
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'The number of rows contained within the section, used to organize content vertically.',
        examples: [null],
      }),
    styles: StylesSchema,
    type: z.string().meta({ description: 'The type of the layout section.', examples: [null] }),
    w: z.int32().meta({ description: 'The width of the layout section.', examples: [null] }),
    x: z
      .int32()
      .meta({ description: 'The x-coordinate position of the layout section.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type LayoutSection = z.infer<typeof LayoutSectionSchema>

export const PublicAccessRuleSchema = z.object({}).meta({ examples: [null] })

export type PublicAccessRule = z.infer<typeof PublicAccessRuleSchema>

export const ContentLanguageVariationSchema = z
  .object({
    archivedInDashboard: z
      .boolean()
      .meta({
        description:
          'Indicates if the page is hidden from the dashboard, though it may still be live.',
        examples: [null],
      }),
    authorName: z
      .string()
      .meta({ description: 'The name of the user that updated this page.', examples: [null] }),
    campaign: z
      .string()
      .meta({
        description: 'The GUID of the marketing campaign this page is a part of.',
        examples: [null],
      }),
    campaignName: z
      .string()
      .meta({
        description: 'The name of the campaign associated with this language variation.',
        examples: [null],
      }),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the content language variation was created.',
        examples: [null],
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'ID of object to set as primary in multi-language group.',
        examples: [null],
      }),
    name: z.string().meta({ description: 'The internal name of the page.', examples: [null] }),
    password: z
      .string()
      .meta({ description: 'A password required to view the page, if set.', examples: [null] }),
    publicAccessRules: z
      .array(PublicAccessRuleSchema)
      .meta({
        description:
          'A list of rules defining public access permissions for this language variation.',
        examples: [null],
      }),
    publicAccessRulesEnabled: z
      .boolean()
      .meta({
        description: 'Determines if public access rules should be respected.',
        examples: [null],
      }),
    publishDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the page is scheduled to be published.',
        examples: [null],
      }),
    slug: z
      .string()
      .meta({
        description: 'The path of this page, appended to the domain to construct the URL.',
        examples: [null],
      }),
    state: z
      .string()
      .meta({ description: 'An ENUM descibing the current state of this page.', examples: [null] }),
    tagIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'A list of tag IDs associated with this language variation.',
        examples: [null],
      })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the content language variation was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContentLanguageVariation = z.infer<typeof ContentLanguageVariationSchema>

export const PageSchema = z
  .object({
    abStatus: z
      .enum([
        'automated_loser_variant',
        'automated_master',
        'automated_variant',
        'loser_variant',
        'mab_master',
        'mab_variant',
        'master',
        'variant',
      ])
      .meta({
        description: 'The status of the AB test associated with this page, if applicable',
        examples: [null],
      }),
    abTestId: z
      .string()
      .meta({
        description: 'The ID of the AB test associated with this page, if applicable',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when this page was deleted.', examples: [null] }),
    archivedInDashboard: z
      .boolean()
      .meta({
        description:
          'If True, the page will not show up in your dashboard, although the page could still be live.',
        examples: [null],
      }),
    attachedStylesheets: z
      .array(
        z.record(z.string(), z.object({}).meta({ examples: [null] })).meta({ examples: [null] }),
      )
      .meta({
        description:
          'List of stylesheets to attach to this page. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
        examples: [null],
      }),
    authorName: z
      .string()
      .meta({ description: 'The name of the user that updated this page.', examples: [null] }),
    campaign: z
      .string()
      .meta({
        description: 'The GUID of the marketing campaign this page is a part of.',
        examples: [null],
      }),
    categoryId: z
      .int32()
      .meta({ description: 'ID of the type of object this is. Should always .', examples: [null] }),
    contentGroupId: z
      .string()
      .meta({
        description:
          'Required when creating or cloning blog posts. The unique identifier for the content group associated with the blog. ',
        examples: [null],
      }),
    contentTypeCategory: z
      .enum([
        '0',
        '1',
        '10',
        '11',
        '12',
        '13',
        '14',
        '15',
        '16',
        '17',
        '18',
        '19',
        '2',
        '20',
        '21',
        '22',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
      ])
      .meta({
        description:
          'An ENUM descibing the type of this object. Should be either LANDING_PAGE or SITE_PAGE.',
        examples: [null],
      }),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the page was created.',
        examples: [null],
      }),
    createdById: z
      .string()
      .meta({ description: 'The ID of the user that created this page.', examples: [null] }),
    currentState: z
      .enum([
        'AGENT_GENERATED',
        'AUTOMATED',
        'AUTOMATED_AB',
        'AUTOMATED_AB_VARIANT',
        'AUTOMATED_DRAFT',
        'AUTOMATED_DRAFT_AB',
        'AUTOMATED_DRAFT_ABVARIANT',
        'AUTOMATED_FOR_FORM',
        'AUTOMATED_FOR_FORM_BUFFER',
        'AUTOMATED_FOR_FORM_DRAFT',
        'AUTOMATED_FOR_FORM_LEGACY',
        'AUTOMATED_LOSER_ABVARIANT',
        'AUTOMATED_SENDING',
        'BLOG_EMAIL_DRAFT',
        'BLOG_EMAIL_PUBLISHED',
        'DRAFT',
        'DRAFT_AB',
        'DRAFT_AB_VARIANT',
        'ERROR',
        'LOSER_AB_VARIANT',
        'PAGE_STUB',
        'PRE_PROCESSING',
        'PROCESSING',
        'PUBLISHED',
        'PUBLISHED_AB',
        'PUBLISHED_AB_VARIANT',
        'PUBLISHED_OR_SCHEDULED',
        'RSS_TO_EMAIL_DRAFT',
        'RSS_TO_EMAIL_PUBLISHED',
        'SCHEDULED',
        'SCHEDULED_AB',
        'SCHEDULED_OR_PUBLISHED',
      ])
      .meta({
        description: 'A generated ENUM descibing the current state of this page.',
        examples: [null],
      }),
    currentlyPublished: z
      .boolean()
      .meta({
        description: 'Indicates whether the page is currently published.',
        examples: [null],
      }),
    domain: z
      .string()
      .meta({
        description:
          'The domain this page will resolve to. If null, the page will default to the primary domain for this content type.',
        examples: [null],
      }),
    dynamicPageDataSourceId: z
      .string()
      .meta({
        description: 'The identifier for the data source used by the dynamic page.',
        examples: [null],
      }),
    dynamicPageDataSourceType: z
      .int32()
      .meta({ description: 'The type of data source used by the dynamic page.', examples: [null] }),
    dynamicPageHubDbTableId: z
      .string()
      .meta({
        description: 'The ID of the HubDB table this page references, if applicable',
        examples: [null],
      }),
    enableDomainStylesheets: z
      .boolean()
      .meta({
        description:
          'Boolean to determine whether or not the styles from the template should be applied.',
        examples: [null],
      }),
    enableLayoutStylesheets: z
      .boolean()
      .meta({
        description:
          'Boolean to determine whether or not the styles from the template should be applied.',
        examples: [null],
      }),
    featuredImage: z
      .string()
      .meta({ description: 'The featuredImage of this page.', examples: [null] }),
    featuredImageAltText: z
      .string()
      .meta({ description: 'Alt Text of the featuredImage.', examples: [null] }),
    folderId: z
      .string()
      .meta({
        description:
          'The ID of the associated folder this landing page is organized under in the app dashboard.',
        examples: [null],
      }),
    footerHtml: z
      .string()
      .meta({
        description:
          'Custom HTML for embed codes, javascript that should be placed before the </body> tag of the page.',
        examples: [null],
      }),
    headHtml: z
      .string()
      .meta({
        description:
          'Custom HTML for embed codes, javascript, etc. that goes in the <head> tag of the page.',
        examples: [null],
      }),
    htmlTitle: z.string().meta({ description: 'The html title of this page.', examples: [null] }),
    id: z.string().meta({ description: 'The unique ID of the page.', examples: [null] }),
    includeDefaultCustomCss: z
      .boolean()
      .meta({
        description: 'Boolean to determine whether or not the Primary CSS Files should be applied.',
        examples: [null],
      }),
    language: z
      .enum([
        'aa',
        'ab',
        'ae',
        'af',
        'af-na',
        'af-za',
        'agq',
        'agq-cm',
        'ak',
        'ak-gh',
        'am',
        'am-et',
        'an',
        'ann',
        'ann-ng',
        'ar',
        'ar-001',
        'ar-ae',
        'ar-bh',
        'ar-dj',
        'ar-dz',
        'ar-eg',
        'ar-eh',
        'ar-er',
        'ar-il',
        'ar-iq',
        'ar-jo',
        'ar-km',
        'ar-kw',
        'ar-lb',
        'ar-ly',
        'ar-ma',
        'ar-mr',
        'ar-om',
        'ar-ps',
        'ar-qa',
        'ar-sa',
        'ar-sd',
        'ar-so',
        'ar-ss',
        'ar-sy',
        'ar-td',
        'ar-tn',
        'ar-ye',
        'as',
        'as-in',
        'asa',
        'asa-tz',
        'ast',
        'ast-es',
        'av',
        'ay',
        'az',
        'az-az',
        'ba',
        'bal',
        'bal-pk',
        'bas',
        'bas-cm',
        'be',
        'be-by',
        'bem',
        'bem-zm',
        'bez',
        'bez-tz',
        'bg',
        'bg-bg',
        'bgc',
        'bgc-in',
        'bho',
        'bho-in',
        'bi',
        'blo',
        'blo-bj',
        'bm',
        'bm-ml',
        'bn',
        'bn-bd',
        'bn-in',
        'bo',
        'bo-cn',
        'bo-in',
        'br',
        'br-fr',
        'brx',
        'brx-in',
        'bs',
        'bs-ba',
        'ca',
        'ca-ad',
        'ca-es',
        'ca-fr',
        'ca-it',
        'ccp',
        'ccp-bd',
        'ccp-in',
        'ce',
        'ce-ru',
        'ceb',
        'ceb-ph',
        'cgg',
        'cgg-ug',
        'ch',
        'chr',
        'chr-us',
        'ckb',
        'ckb-iq',
        'ckb-ir',
        'co',
        'cr',
        'cs',
        'cs-cz',
        'csw',
        'csw-ca',
        'cu',
        'cu-ru',
        'cv',
        'cv-ru',
        'cy',
        'cy-gb',
        'da',
        'da-dk',
        'da-gl',
        'dav',
        'dav-ke',
        'de',
        'de-at',
        'de-be',
        'de-ch',
        'de-de',
        'de-gr',
        'de-it',
        'de-li',
        'de-lu',
        'dje',
        'dje-ne',
        'doi',
        'doi-in',
        'dsb',
        'dsb-de',
        'dua',
        'dua-cm',
        'dv',
        'dyo',
        'dyo-sn',
        'dz',
        'dz-bt',
        'ebu',
        'ebu-ke',
        'ee',
        'ee-gh',
        'ee-tg',
        'el',
        'el-cy',
        'el-gr',
        'en',
        'en-001',
        'en-150',
        'en-ae',
        'en-ag',
        'en-ai',
        'en-as',
        'en-at',
        'en-au',
        'en-bb',
        'en-be',
        'en-bi',
        'en-bm',
        'en-bs',
        'en-bw',
        'en-bz',
        'en-ca',
        'en-cc',
        'en-ch',
        'en-ck',
        'en-cm',
        'en-cn',
        'en-cx',
        'en-cy',
        'en-cz',
        'en-de',
        'en-dg',
        'en-dk',
        'en-dm',
        'en-ee',
        'en-eg',
        'en-er',
        'en-es',
        'en-fi',
        'en-fj',
        'en-fk',
        'en-fm',
        'en-fr',
        'en-gb',
        'en-gd',
        'en-gg',
        'en-gh',
        'en-gi',
        'en-gm',
        'en-gs',
        'en-gu',
        'en-gy',
        'en-hk',
        'en-hu',
        'en-id',
        'en-ie',
        'en-il',
        'en-im',
        'en-in',
        'en-io',
        'en-it',
        'en-je',
        'en-jm',
        'en-ke',
        'en-ki',
        'en-kn',
        'en-ky',
        'en-lc',
        'en-lr',
        'en-ls',
        'en-lu',
        'en-mg',
        'en-mh',
        'en-mo',
        'en-mp',
        'en-ms',
        'en-mt',
        'en-mu',
        'en-mv',
        'en-mw',
        'en-mx',
        'en-my',
        'en-na',
        'en-nf',
        'en-ng',
        'en-nl',
        'en-no',
        'en-nr',
        'en-nu',
        'en-nz',
        'en-pg',
        'en-ph',
        'en-pk',
        'en-pl',
        'en-pn',
        'en-pr',
        'en-pt',
        'en-pw',
        'en-ro',
        'en-rw',
        'en-sb',
        'en-sc',
        'en-sd',
        'en-se',
        'en-sg',
        'en-sh',
        'en-si',
        'en-sk',
        'en-sl',
        'en-ss',
        'en-sx',
        'en-sz',
        'en-tc',
        'en-th',
        'en-tk',
        'en-tn',
        'en-to',
        'en-tt',
        'en-tv',
        'en-tz',
        'en-ug',
        'en-um',
        'en-us',
        'en-vc',
        'en-vg',
        'en-vi',
        'en-vn',
        'en-vu',
        'en-ws',
        'en-za',
        'en-zm',
        'en-zw',
        'eo',
        'eo-001',
        'es',
        'es-419',
        'es-ar',
        'es-bo',
        'es-br',
        'es-bz',
        'es-cl',
        'es-co',
        'es-cr',
        'es-cu',
        'es-do',
        'es-ea',
        'es-ec',
        'es-es',
        'es-gq',
        'es-gt',
        'es-hn',
        'es-ic',
        'es-mx',
        'es-ni',
        'es-pa',
        'es-pe',
        'es-ph',
        'es-pr',
        'es-py',
        'es-sv',
        'es-us',
        'es-uy',
        'es-ve',
        'et',
        'et-ee',
        'eu',
        'eu-es',
        'ewo',
        'ewo-cm',
        'fa',
        'fa-af',
        'fa-ir',
        'ff',
        'ff-bf',
        'ff-cm',
        'ff-gh',
        'ff-gm',
        'ff-gn',
        'ff-gw',
        'ff-lr',
        'ff-mr',
        'ff-ne',
        'ff-ng',
        'ff-sl',
        'ff-sn',
        'fi',
        'fi-fi',
        'fil',
        'fil-ph',
        'fj',
        'fo',
        'fo-dk',
        'fo-fo',
        'fr',
        'fr-be',
        'fr-bf',
        'fr-bi',
        'fr-bj',
        'fr-bl',
        'fr-ca',
        'fr-cd',
        'fr-cf',
        'fr-cg',
        'fr-ch',
        'fr-ci',
        'fr-cm',
        'fr-dj',
        'fr-dz',
        'fr-fr',
        'fr-ga',
        'fr-gf',
        'fr-gn',
        'fr-gp',
        'fr-gq',
        'fr-ht',
        'fr-km',
        'fr-lu',
        'fr-ma',
        'fr-mc',
        'fr-mf',
        'fr-mg',
        'fr-ml',
        'fr-mq',
        'fr-mr',
        'fr-mu',
        'fr-nc',
        'fr-ne',
        'fr-pf',
        'fr-pm',
        'fr-re',
        'fr-rw',
        'fr-sc',
        'fr-sn',
        'fr-sy',
        'fr-td',
        'fr-tg',
        'fr-tn',
        'fr-vu',
        'fr-wf',
        'fr-yt',
        'frr',
        'frr-de',
        'fur',
        'fur-it',
        'fy',
        'fy-nl',
        'ga',
        'ga-gb',
        'ga-ie',
        'gaa',
        'gaa-gh',
        'gd',
        'gd-gb',
        'gl',
        'gl-es',
        'gn',
        'gsw',
        'gsw-ch',
        'gsw-fr',
        'gsw-li',
        'gu',
        'gu-in',
        'guz',
        'guz-ke',
        'gv',
        'gv-im',
        'ha',
        'ha-gh',
        'ha-ne',
        'ha-ng',
        'haw',
        'haw-us',
        'he',
        'he-il',
        'hi',
        'hi-in',
        'hmn',
        'ho',
        'hr',
        'hr-ba',
        'hr-hr',
        'hsb',
        'hsb-de',
        'ht',
        'ht-ht',
        'hu',
        'hu-hu',
        'hy',
        'hy-am',
        'hz',
        'ia',
        'ia-001',
        'id',
        'id-id',
        'ie',
        'ie-ee',
        'ig',
        'ig-ng',
        'ii',
        'ii-cn',
        'ik',
        'io',
        'is',
        'is-is',
        'it',
        'it-ch',
        'it-it',
        'it-sm',
        'it-va',
        'iu',
        'ja',
        'ja-jp',
        'jgo',
        'jgo-cm',
        'jmc',
        'jmc-tz',
        'jv',
        'jv-id',
        'ka',
        'ka-ge',
        'kab',
        'kab-dz',
        'kam',
        'kam-ke',
        'kar',
        'kde',
        'kde-tz',
        'kea',
        'kea-cv',
        'kg',
        'kgp',
        'kgp-br',
        'kh',
        'khq',
        'khq-ml',
        'ki',
        'ki-ke',
        'kj',
        'kk',
        'kk-kz',
        'kkj',
        'kkj-cm',
        'kl',
        'kl-gl',
        'kln',
        'kln-ke',
        'km',
        'km-kh',
        'kn',
        'kn-in',
        'ko',
        'ko-cn',
        'ko-kp',
        'ko-kr',
        'kok',
        'kok-in',
        'kr',
        'ks',
        'ks-in',
        'ksb',
        'ksb-tz',
        'ksf',
        'ksf-cm',
        'ksh',
        'ksh-de',
        'ku',
        'ku-tr',
        'kv',
        'kw',
        'kw-gb',
        'kxv',
        'kxv-in',
        'ky',
        'ky-kg',
        'la',
        'lag',
        'lag-tz',
        'lb',
        'lb-lu',
        'lg',
        'lg-ug',
        'li',
        'lij',
        'lij-it',
        'lkt',
        'lkt-us',
        'lmo',
        'lmo-it',
        'ln',
        'ln-ao',
        'ln-cd',
        'ln-cf',
        'ln-cg',
        'lo',
        'lo-la',
        'lrc',
        'lrc-iq',
        'lrc-ir',
        'lt',
        'lt-lt',
        'lu',
        'lu-cd',
        'luo',
        'luo-ke',
        'luy',
        'luy-ke',
        'lv',
        'lv-lv',
        'mai',
        'mai-in',
        'mas',
        'mas-ke',
        'mas-tz',
        'mdf',
        'mdf-ru',
        'mer',
        'mer-ke',
        'mfe',
        'mfe-mu',
        'mg',
        'mg-mg',
        'mgh',
        'mgh-mz',
        'mgo',
        'mgo-cm',
        'mh',
        'mi',
        'mi-nz',
        'mk',
        'mk-mk',
        'ml',
        'ml-in',
        'mn',
        'mn-mn',
        'mni',
        'mni-in',
        'mr',
        'mr-in',
        'ms',
        'ms-bn',
        'ms-id',
        'ms-my',
        'ms-sg',
        'mt',
        'mt-mt',
        'mua',
        'mua-cm',
        'my',
        'my-mm',
        'mzn',
        'mzn-ir',
        'na',
        'naq',
        'naq-na',
        'nb',
        'nb-no',
        'nb-sj',
        'nd',
        'nd-zw',
        'nds',
        'nds-de',
        'nds-nl',
        'ne',
        'ne-in',
        'ne-np',
        'ng',
        'nl',
        'nl-aw',
        'nl-be',
        'nl-bq',
        'nl-ch',
        'nl-cw',
        'nl-lu',
        'nl-nl',
        'nl-sr',
        'nl-sx',
        'nmg',
        'nmg-cm',
        'nn',
        'nn-no',
        'nnh',
        'nnh-cm',
        'no',
        'no-no',
        'nqo',
        'nqo-gn',
        'nr',
        'nso',
        'nso-za',
        'nus',
        'nus-ss',
        'nv',
        'ny',
        'nyn',
        'nyn-ug',
        'oc',
        'oc-es',
        'oc-fr',
        'oj',
        'om',
        'om-et',
        'om-ke',
        'or',
        'or-in',
        'os',
        'os-ge',
        'os-ru',
        'pa',
        'pa-in',
        'pa-pk',
        'pcm',
        'pcm-ng',
        'pi',
        'pis',
        'pis-sb',
        'pl',
        'pl-pl',
        'prg',
        'prg-001',
        'ps',
        'ps-af',
        'ps-pk',
        'pt',
        'pt-ao',
        'pt-br',
        'pt-ch',
        'pt-cv',
        'pt-gq',
        'pt-gw',
        'pt-lu',
        'pt-mo',
        'pt-mz',
        'pt-pt',
        'pt-st',
        'pt-tl',
        'qu',
        'qu-bo',
        'qu-ec',
        'qu-pe',
        'raj',
        'raj-in',
        'rm',
        'rm-ch',
        'rn',
        'rn-bi',
        'ro',
        'ro-md',
        'ro-ro',
        'rof',
        'rof-tz',
        'ru',
        'ru-by',
        'ru-kg',
        'ru-kz',
        'ru-md',
        'ru-ru',
        'ru-ua',
        'rw',
        'rw-rw',
        'rwk',
        'rwk-tz',
        'sa',
        'sa-in',
        'sah',
        'sah-ru',
        'saq',
        'saq-ke',
        'sat',
        'sat-in',
        'sbp',
        'sbp-tz',
        'sc',
        'sc-it',
        'sd',
        'sd-in',
        'sd-pk',
        'se',
        'se-fi',
        'se-no',
        'se-se',
        'seh',
        'seh-mz',
        'ses',
        'ses-ml',
        'sg',
        'sg-cf',
        'shi',
        'shi-ma',
        'si',
        'si-lk',
        'sk',
        'sk-sk',
        'sl',
        'sl-si',
        'sm',
        'smn',
        'smn-fi',
        'sms',
        'sms-fi',
        'sn',
        'sn-zw',
        'so',
        'so-dj',
        'so-et',
        'so-ke',
        'so-so',
        'sq',
        'sq-al',
        'sq-mk',
        'sq-xk',
        'sr',
        'sr-ba',
        'sr-cs',
        'sr-me',
        'sr-rs',
        'sr-xk',
        'ss',
        'st',
        'st-ls',
        'st-za',
        'su',
        'su-id',
        'sv',
        'sv-ax',
        'sv-fi',
        'sv-se',
        'sw',
        'sw-cd',
        'sw-ke',
        'sw-tz',
        'sw-ug',
        'sy',
        'syr',
        'syr-iq',
        'syr-sy',
        'szl',
        'szl-pl',
        'ta',
        'ta-in',
        'ta-lk',
        'ta-my',
        'ta-sg',
        'te',
        'te-in',
        'teo',
        'teo-ke',
        'teo-ug',
        'tg',
        'tg-tj',
        'th',
        'th-th',
        'ti',
        'ti-er',
        'ti-et',
        'tk',
        'tk-tm',
        'tl',
        'tn',
        'tn-bw',
        'tn-za',
        'to',
        'to-to',
        'tok',
        'tok-001',
        'tr',
        'tr-cy',
        'tr-tr',
        'ts',
        'tt',
        'tt-ru',
        'tw',
        'twq',
        'twq-ne',
        'ty',
        'tzm',
        'tzm-ma',
        'ug',
        'ug-cn',
        'uk',
        'uk-ua',
        'ur',
        'ur-in',
        'ur-pk',
        'uz',
        'uz-af',
        'uz-uz',
        'vai',
        'vai-lr',
        've',
        'vec',
        'vec-it',
        'vi',
        'vi-vn',
        'vmw',
        'vmw-mz',
        'vo',
        'vo-001',
        'vun',
        'vun-tz',
        'wa',
        'wae',
        'wae-ch',
        'wo',
        'wo-sn',
        'xh',
        'xh-za',
        'xnr',
        'xnr-in',
        'xog',
        'xog-ug',
        'yav',
        'yav-cm',
        'yi',
        'yi-001',
        'yi-ua',
        'yo',
        'yo-bj',
        'yo-ng',
        'yrl',
        'yrl-br',
        'yrl-co',
        'yrl-ve',
        'yue',
        'yue-cn',
        'yue-hk',
        'yue-mo',
        'za',
        'za-cn',
        'zgh',
        'zgh-ma',
        'zh',
        'zh-cn',
        'zh-hans',
        'zh-hant',
        'zh-hk',
        'zh-mo',
        'zh-my',
        'zh-sg',
        'zh-tw',
        'zu',
        'zu-za',
      ])
      .meta({
        description:
          'The explicitly defined ISO 639 language code of the page. If null, the page will default to the language of the Domain.',
        examples: [null],
      }),
    layoutSections: z
      .record(z.string(), LayoutSectionSchema)
      .meta({
        description: 'A structure detailing the layout sections of the page.',
        examples: [null],
      }),
    linkRelCanonicalUrl: z
      .string()
      .meta({
        description:
          'Optional override to set the URL to be used in the rel=canonical link tag on the page.',
        examples: [null],
      }),
    mabExperimentId: z
      .string()
      .meta({
        description:
          'The ID of the MAB test (or dynamic test) associated with this page, if applicable',
        examples: [null],
      }),
    metaDescription: z
      .string()
      .meta({
        description: 'A description that goes in <meta> tag on the page.',
        examples: [null],
      }),
    name: z.string().meta({ description: 'The internal name of the page.', examples: [null] }),
    pageExpiryDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The date at which this page should expire and begin redirecting to another url or page.',
        examples: [null],
      }),
    pageExpiryEnabled: z
      .boolean()
      .meta({
        description: 'Boolean describing if the page expiration feature is enabled for this page',
        examples: [null],
      }),
    pageExpiryRedirectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The ID of another page this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectUrl.",
        examples: [null],
      }),
    pageExpiryRedirectUrl: z
      .string()
      .meta({
        description:
          "The URL this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectId.",
        examples: [null],
      }),
    pageRedirected: z
      .boolean()
      .meta({
        description:
          'A generated Boolean describing whether or not this page is currently expired and being redirected.',
        examples: [null],
      }),
    password: z
      .string()
      .meta({
        description:
          'Set this to create a password protected page. Entering the password will be required to view the page.',
        examples: [null],
      }),
    publicAccessRules: z
      .array(PublicAccessRuleSchema)
      .meta({
        description: 'Rules for require member registration to access private content.',
        examples: [null],
      }),
    publicAccessRulesEnabled: z
      .boolean()
      .meta({
        description: 'Boolean to determine whether or not to respect publicAccessRules.',
        examples: [null],
      }),
    publishDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date (ISO8601 format) the page is to be published at.',
        examples: [null],
      }),
    publishImmediately: z
      .boolean()
      .meta({
        description:
          'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
        examples: [null],
      }),
    slug: z
      .string()
      .meta({
        description:
          'The path of the this page. This field is appended to the domain to construct the url of this page.',
        examples: [null],
      }),
    state: z
      .string()
      .max(25)
      .meta({ description: 'An ENUM descibing the current state of this page.', examples: [null] }),
    subcategory: z
      .string()
      .meta({
        description: 'Details the type of page this is. Should always be landing_page or site_page',
        examples: [null],
      }),
    templatePath: z
      .string()
      .meta({
        description: 'String detailing the path of the template used for this page.',
        examples: [null],
      }),
    themeSettingsValues: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description: 'A collection of settings specific to the theme applied to the page.',
        examples: [null],
      }),
    translatedFromId: z
      .string()
      .meta({
        description: 'ID of the primary page this object was translated from.',
        examples: [null],
      }),
    translations: z
      .record(z.string(), ContentLanguageVariationSchema)
      .meta({
        description:
          'A map of translations for the page, each associated with a specific language variation.',
        examples: [null],
      }),
    updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the page was last updated.',
        examples: [null],
      }),
    updatedById: z
      .string()
      .meta({ description: 'The ID of the user that updated this page.', examples: [null] }),
    url: z
      .string()
      .meta({
        description: 'A generated field representing the URL of this page.',
        examples: [null],
      }),
    useFeaturedImage: z
      .boolean()
      .meta({
        description: 'Boolean to determine if this page should use a featuredImage.',
        examples: [null],
      }),
    widgetContainers: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'A data structure containing the data for all the modules inside the containers for this page. This will only be populated if the page has widget containers.',
        examples: [null],
      }),
    widgets: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description: 'A data structure containing the data for all the modules for this page.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type Page = z.infer<typeof PageSchema>

export const BatchInputPageSchema = z
  .object({
    inputs: z.array(PageSchema).meta({ description: 'Pages to input.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchInputPage = z.infer<typeof BatchInputPageSchema>

export const BatchInputStringSchema = z
  .object({
    inputs: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'Strings to input.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchInputString = z.infer<typeof BatchInputStringSchema>

export const BatchResponseContentFolderSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation completion.', examples: [null] }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Links associated with batch operation.', examples: [null] })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation request.', examples: [null] })
      .exactOptional(),
    results: z
      .array(ContentFolderSchema)
      .meta({ description: 'Results of batch operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation start.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'Status of batch operation.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseContentFolder = z.infer<typeof BatchResponseContentFolderSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z.string().meta({ description: 'Error category.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({ description: 'Error context.', examples: [null] }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'List of error details.', examples: [null] }),
    id: z
      .string()
      .meta({ description: 'Error ID.', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Error links.', examples: [null] }),
    message: z.string().meta({ description: 'Error message.', examples: [null] }),
    status: z.string().meta({ description: 'Error status.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({ description: 'Error subcategory.', examples: [null] })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponseContentFolderWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation completion.', examples: [null] }),
    errors: z
      .array(StandardErrorSchema)
      .meta({ description: 'Errors in batch operation.', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Links associated with batch operation.', examples: [null] })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({ description: 'Number of errors.', examples: [null] })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation request.', examples: [null] })
      .exactOptional(),
    results: z
      .array(ContentFolderSchema)
      .meta({ description: 'Results of batch operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation start.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'Status of batch operation.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseContentFolderWithErrors = z.infer<
  typeof BatchResponseContentFolderWithErrorsSchema
>

export const BatchResponsePageSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation completion.', examples: [null] }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Links associated with batch operation.', examples: [null] })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation request.', examples: [null] })
      .exactOptional(),
    results: z
      .array(PageSchema)
      .meta({ description: 'Results of batch operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation start.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'Status of batch operation.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponsePage = z.infer<typeof BatchResponsePageSchema>

export const BatchResponsePageWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation completion.', examples: [null] }),
    errors: z
      .array(StandardErrorSchema)
      .meta({ description: 'Errors in batch operation.', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ description: 'Links associated with batch operation.', examples: [null] })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({ description: 'Number of errors.', examples: [null] })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation request.', examples: [null] })
      .exactOptional(),
    results: z
      .array(PageSchema)
      .meta({ description: 'Results of batch operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation start.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'Status of batch operation.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponsePageWithErrors = z.infer<typeof BatchResponsePageWithErrorsSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string that serves as the paging cursor token, indicating the position after the last successfully read resource. It is used to fetch the next set of results in a paginated response.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description:
          'A string containing the URL link to the next page of results in a paginated response.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const CollectionResponseWithTotalContentFolderForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(ContentFolderSchema)
      .meta({ description: 'Collection of content folders.', examples: [null] }),
    total: z.int32().meta({ description: 'Total number of content folders.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalContentFolderForwardPaging = z.infer<
  typeof CollectionResponseWithTotalContentFolderForwardPagingSchema
>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'A string token used as a cursor to retrieve the previous set of results in a paginated response.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description:
          'A URL that provides access to the previous page of results in a paginated response.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const VersionUserSchema = z
  .object({
    email: z.string().meta({ description: 'Email address of the user.', examples: [null] }),
    fullName: z
      .string()
      .meta({ description: 'First and last name of the user.', examples: [null] }),
    id: z.string().meta({ description: 'ID of the user.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type VersionUser = z.infer<typeof VersionUserSchema>

export const ContentFolderVersionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this version of the content folder.',
        examples: [null],
      }),
    object: ContentFolderSchema,
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this version was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    user: VersionUserSchema,
  })
  .meta({ examples: [null] })

export type ContentFolderVersion = z.infer<typeof ContentFolderVersionSchema>

export const CollectionResponseWithTotalContentFolderVersionSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(ContentFolderVersionSchema)
      .meta({
        description:
          'An array containing the content folder version objects returned in the current response.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description:
          'An integer representing the total number of content folder versions available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalContentFolderVersion = z.infer<
  typeof CollectionResponseWithTotalContentFolderVersionSchema
>

export const CollectionResponseWithTotalPageForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z.array(PageSchema).meta({ description: 'Collection of pages.', examples: [null] }),
    total: z.int32().meta({ description: 'Total number of pages.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPageForwardPaging = z.infer<
  typeof CollectionResponseWithTotalPageForwardPagingSchema
>

export const PageVersionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this specific version of the page.',
        examples: [null],
      }),
    object: PageSchema,
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this version was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    user: VersionUserSchema,
  })
  .meta({ examples: [null] })

export type PageVersion = z.infer<typeof PageVersionSchema>

export const CollectionResponseWithTotalPageVersionSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PageVersionSchema)
      .meta({
        description: 'An array containing the individual items or results of the collection.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'An integer representing the total number of items in the collection.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPageVersion = z.infer<
  typeof CollectionResponseWithTotalPageVersionSchema
>

export const ContentCloneRequestVNextSchema = z
  .object({
    cloneName: z
      .string()
      .meta({ description: 'Name of the cloned object.', examples: [null] })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of the object to be cloned.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ContentCloneRequestVNext = z.infer<typeof ContentCloneRequestVNextSchema>

export const ContentLanguageCloneRequestVNextSchema = z
  .object({
    id: z.string().meta({ description: 'ID of content to clone.', examples: [null] }),
    language: z
      .string()
      .meta({ description: 'Target language of new variant.', examples: [null] })
      .exactOptional(),
    primaryLanguage: z
      .string()
      .meta({ description: 'Language of primary content to clone.', examples: [null] })
      .exactOptional(),
    usePublished: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the published version of the page should be used for creating the language variation. If true, the published version is used; otherwise, the draft version is used.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContentLanguageCloneRequestVNext = z.infer<
  typeof ContentLanguageCloneRequestVNextSchema
>

export const ContentScheduleRequestVNextSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the object to be scheduled.', examples: [null] }),
    publishDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date the object should transition from scheduled to published.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContentScheduleRequestVNext = z.infer<typeof ContentScheduleRequestVNextSchema>

export const DetachFromLangGroupRequestVNextSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'ID of the object to remove from a multi-language group.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type DetachFromLangGroupRequestVNext = z.infer<typeof DetachFromLangGroupRequestVNextSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const SetNewLanguagePrimaryRequestVNextSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'ID of object to set as primary in multi-language group.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SetNewLanguagePrimaryRequestVNext = z.infer<
  typeof SetNewLanguagePrimaryRequestVNextSchema
>

export const UpdateLanguagesRequestVNextSchema = z
  .object({
    languages: z
      .record(
        z.string(),
        z
          .enum([
            'aa',
            'ab',
            'ae',
            'af',
            'af-na',
            'af-za',
            'agq',
            'agq-cm',
            'ak',
            'ak-gh',
            'am',
            'am-et',
            'an',
            'ann',
            'ann-ng',
            'ar',
            'ar-001',
            'ar-ae',
            'ar-bh',
            'ar-dj',
            'ar-dz',
            'ar-eg',
            'ar-eh',
            'ar-er',
            'ar-il',
            'ar-iq',
            'ar-jo',
            'ar-km',
            'ar-kw',
            'ar-lb',
            'ar-ly',
            'ar-ma',
            'ar-mr',
            'ar-om',
            'ar-ps',
            'ar-qa',
            'ar-sa',
            'ar-sd',
            'ar-so',
            'ar-ss',
            'ar-sy',
            'ar-td',
            'ar-tn',
            'ar-ye',
            'as',
            'asa',
            'asa-tz',
            'ast',
            'ast-es',
            'as-in',
            'av',
            'ay',
            'az',
            'az-az',
            'ba',
            'bal',
            'bal-pk',
            'bas',
            'bas-cm',
            'be',
            'bem',
            'bem-zm',
            'bez',
            'bez-tz',
            'be-by',
            'bg',
            'bgc',
            'bgc-in',
            'bg-bg',
            'bi',
            'bho',
            'bho-in',
            'blo',
            'blo-bj',
            'bm',
            'bm-ml',
            'bn',
            'bn-bd',
            'bn-in',
            'bo',
            'bo-cn',
            'bo-in',
            'br',
            'brx',
            'brx-in',
            'br-fr',
            'bs',
            'bs-ba',
            'ca',
            'ca-ad',
            'ca-es',
            'ca-fr',
            'ca-it',
            'ccp',
            'ccp-bd',
            'ccp-in',
            'ce',
            'ceb',
            'ceb-ph',
            'ce-ru',
            'ch',
            'cgg',
            'cgg-ug',
            'chr',
            'chr-us',
            'ckb',
            'ckb-iq',
            'ckb-ir',
            'co',
            'cr',
            'cs',
            'cs-cz',
            'csw',
            'csw-ca',
            'cu',
            'cu-ru',
            'cv',
            'cv-ru',
            'cy',
            'cy-gb',
            'da',
            'dav',
            'dav-ke',
            'da-dk',
            'da-gl',
            'de',
            'de-at',
            'de-be',
            'de-ch',
            'de-de',
            'de-gr',
            'de-it',
            'de-li',
            'de-lu',
            'dje',
            'dje-ne',
            'doi',
            'doi-in',
            'dsb',
            'dsb-de',
            'dua',
            'dua-cm',
            'dyo',
            'dyo-sn',
            'dv',
            'dz',
            'dz-bt',
            'ebu',
            'ebu-ke',
            'ee',
            'ee-gh',
            'ee-tg',
            'el',
            'el-cy',
            'el-gr',
            'en',
            'en-001',
            'en-150',
            'en-ae',
            'en-ag',
            'en-ai',
            'en-as',
            'en-at',
            'en-au',
            'en-bb',
            'en-be',
            'en-bi',
            'en-bm',
            'en-bs',
            'en-bw',
            'en-bz',
            'en-ca',
            'en-cc',
            'en-ch',
            'en-ck',
            'en-cm',
            'en-cn',
            'en-cx',
            'en-cy',
            'en-cz',
            'en-de',
            'en-dg',
            'en-dk',
            'en-dm',
            'en-ee',
            'en-eg',
            'en-er',
            'en-es',
            'en-fi',
            'en-fj',
            'en-fk',
            'en-fm',
            'en-fr',
            'en-gb',
            'en-gd',
            'en-gg',
            'en-gh',
            'en-gi',
            'en-gm',
            'en-gs',
            'en-gu',
            'en-gy',
            'en-hk',
            'en-hu',
            'en-id',
            'en-ie',
            'en-il',
            'en-im',
            'en-in',
            'en-io',
            'en-it',
            'en-je',
            'en-jm',
            'en-ke',
            'en-ki',
            'en-kn',
            'en-ky',
            'en-lc',
            'en-lr',
            'en-ls',
            'en-lu',
            'en-mg',
            'en-mh',
            'en-mo',
            'en-mp',
            'en-ms',
            'en-mt',
            'en-mu',
            'en-mv',
            'en-mw',
            'en-mx',
            'en-my',
            'en-na',
            'en-nf',
            'en-ng',
            'en-nl',
            'en-no',
            'en-nr',
            'en-nu',
            'en-nz',
            'en-pg',
            'en-ph',
            'en-pk',
            'en-pl',
            'en-pn',
            'en-pr',
            'en-pt',
            'en-pw',
            'en-ro',
            'en-rw',
            'en-sb',
            'en-sc',
            'en-sd',
            'en-se',
            'en-sg',
            'en-sh',
            'en-si',
            'en-sk',
            'en-sl',
            'en-ss',
            'en-sx',
            'en-sz',
            'en-tc',
            'en-th',
            'en-tk',
            'en-tn',
            'en-to',
            'en-tt',
            'en-tv',
            'en-tz',
            'en-ug',
            'en-um',
            'en-us',
            'en-vc',
            'en-vg',
            'en-vi',
            'en-vn',
            'en-vu',
            'en-ws',
            'en-za',
            'en-zm',
            'en-zw',
            'eo',
            'eo-001',
            'es',
            'es-419',
            'es-ar',
            'es-bo',
            'es-br',
            'es-bz',
            'es-cl',
            'es-co',
            'es-cr',
            'es-cu',
            'es-do',
            'es-ea',
            'es-ec',
            'es-es',
            'es-gq',
            'es-gt',
            'es-hn',
            'es-ic',
            'es-mx',
            'es-ni',
            'es-pa',
            'es-pe',
            'es-ph',
            'es-pr',
            'es-py',
            'es-sv',
            'es-us',
            'es-uy',
            'es-ve',
            'et',
            'et-ee',
            'eu',
            'eu-es',
            'ewo',
            'ewo-cm',
            'fa',
            'fa-af',
            'fa-ir',
            'ff',
            'ff-bf',
            'ff-cm',
            'ff-gh',
            'ff-gm',
            'ff-gn',
            'ff-gw',
            'ff-lr',
            'ff-mr',
            'ff-ne',
            'ff-ng',
            'ff-sl',
            'ff-sn',
            'fi',
            'fil',
            'fil-ph',
            'fi-fi',
            'fj',
            'fo',
            'fo-dk',
            'fo-fo',
            'fr',
            'frr',
            'frr-de',
            'fr-be',
            'fr-bf',
            'fr-bi',
            'fr-bj',
            'fr-bl',
            'fr-ca',
            'fr-cd',
            'fr-cf',
            'fr-cg',
            'fr-ch',
            'fr-ci',
            'fr-cm',
            'fr-dj',
            'fr-dz',
            'fr-fr',
            'fr-ga',
            'fr-gf',
            'fr-gn',
            'fr-gp',
            'fr-gq',
            'fr-ht',
            'fr-km',
            'fr-lu',
            'fr-ma',
            'fr-mc',
            'fr-mf',
            'fr-mg',
            'fr-ml',
            'fr-mq',
            'fr-mr',
            'fr-mu',
            'fr-nc',
            'fr-ne',
            'fr-pf',
            'fr-pm',
            'fr-re',
            'fr-rw',
            'fr-sc',
            'fr-sn',
            'fr-sy',
            'fr-td',
            'fr-tg',
            'fr-tn',
            'fr-vu',
            'fr-wf',
            'fr-yt',
            'fur',
            'fur-it',
            'fy',
            'fy-nl',
            'ga',
            'ga-gb',
            'ga-ie',
            'gaa',
            'gaa-gh',
            'gd',
            'gd-gb',
            'gl',
            'gl-es',
            'gn',
            'gsw',
            'gsw-ch',
            'gsw-fr',
            'gsw-li',
            'gu',
            'guz',
            'guz-ke',
            'gu-in',
            'gv',
            'gv-im',
            'ha',
            'haw',
            'haw-us',
            'ha-gh',
            'ha-ne',
            'ha-ng',
            'he',
            'he-il',
            'hi',
            'hi-in',
            'hmn',
            'ho',
            'hr',
            'hr-ba',
            'hr-hr',
            'ht',
            'ht-ht',
            'hsb',
            'hsb-de',
            'hu',
            'hu-hu',
            'hy',
            'hy-am',
            'hz',
            'ia',
            'ia-001',
            'id',
            'ie',
            'ie-ee',
            'ig',
            'ig-ng',
            'ii',
            'ii-cn',
            'ik',
            'io',
            'id-id',
            'is',
            'is-is',
            'it',
            'it-ch',
            'it-it',
            'it-sm',
            'it-va',
            'iu',
            'ja',
            'ja-jp',
            'jgo',
            'jgo-cm',
            'yi',
            'yi-001',
            'jmc',
            'jmc-tz',
            'jv',
            'jv-id',
            'ka',
            'kab',
            'kab-dz',
            'kam',
            'kam-ke',
            'kar',
            'ka-ge',
            'kde',
            'kde-tz',
            'kea',
            'kea-cv',
            'kgp',
            'kgp-br',
            'kg',
            'kh',
            'khq',
            'khq-ml',
            'ki',
            'ki-ke',
            'kj',
            'kk',
            'kkj',
            'kkj-cm',
            'kk-kz',
            'kl',
            'kln',
            'kln-ke',
            'kl-gl',
            'km',
            'km-kh',
            'kn',
            'kn-in',
            'ko',
            'ko-cn',
            'kok',
            'kok-in',
            'ko-kp',
            'ko-kr',
            'kr',
            'ks',
            'ksb',
            'ksb-tz',
            'ksf',
            'ksf-cm',
            'ksh',
            'ksh-de',
            'ks-in',
            'ku',
            'ku-tr',
            'kv',
            'kw',
            'kw-gb',
            'kxv',
            'kxv-in',
            'ky',
            'ky-kg',
            'lag',
            'lag-tz',
            'la',
            'lb',
            'lb-lu',
            'lg',
            'lg-ug',
            'lkt',
            'lkt-us',
            'li',
            'lij',
            'lij-it',
            'lmo',
            'lmo-it',
            'ln',
            'ln-ao',
            'ln-cd',
            'ln-cf',
            'ln-cg',
            'lo',
            'lo-la',
            'lrc',
            'lrc-iq',
            'lrc-ir',
            'lt',
            'lt-lt',
            'lu',
            'luo',
            'luo-ke',
            'luy',
            'luy-ke',
            'lu-cd',
            'lv',
            'lv-lv',
            'mai',
            'mai-in',
            'mas',
            'mas-ke',
            'mas-tz',
            'mdf',
            'mdf-ru',
            'mer',
            'mer-ke',
            'mfe',
            'mfe-mu',
            'mg',
            'mgh',
            'mgh-mz',
            'mgo',
            'mgo-cm',
            'mg-mg',
            'mh',
            'mi',
            'mi-nz',
            'mk',
            'mk-mk',
            'ml',
            'ml-in',
            'mn',
            'mni',
            'mni-in',
            'mn-mn',
            'mr',
            'mr-in',
            'ms',
            'ms-bn',
            'ms-id',
            'ms-my',
            'ms-sg',
            'mt',
            'mt-mt',
            'mua',
            'mua-cm',
            'my',
            'my-mm',
            'mzn',
            'mzn-ir',
            'naq',
            'naq-na',
            'na',
            'nb',
            'nb-no',
            'nb-sj',
            'nd',
            'nds',
            'nds-de',
            'nds-nl',
            'nd-zw',
            'ne',
            'ne-in',
            'ne-np',
            'ng',
            'nl',
            'nl-aw',
            'nl-be',
            'nl-bq',
            'nl-ch',
            'nl-cw',
            'nl-lu',
            'nl-nl',
            'nl-sr',
            'nl-sx',
            'nmg',
            'nmg-cm',
            'nn',
            'nnh',
            'nnh-cm',
            'nn-no',
            'nqo',
            'nqo-gn',
            'nr',
            'nso',
            'nso-za',
            'nv',
            'ny',
            'no',
            'no-no',
            'nus',
            'nus-ss',
            'nyn',
            'nyn-ug',
            'oc',
            'oc-es',
            'oc-fr',
            'oj',
            'om',
            'om-et',
            'om-ke',
            'or',
            'or-in',
            'os',
            'os-ge',
            'os-ru',
            'pa',
            'pa-in',
            'pa-pk',
            'pcm',
            'pcm-ng',
            'pis',
            'pis-sb',
            'pi',
            'pl',
            'pl-pl',
            'prg',
            'prg-001',
            'ps',
            'ps-af',
            'ps-pk',
            'pt',
            'pt-ao',
            'pt-br',
            'pt-ch',
            'pt-cv',
            'pt-gq',
            'pt-gw',
            'pt-lu',
            'pt-mo',
            'pt-mz',
            'pt-pt',
            'pt-st',
            'pt-tl',
            'qu',
            'qu-bo',
            'qu-ec',
            'qu-pe',
            'raj',
            'raj-in',
            'rm',
            'rm-ch',
            'rn',
            'rn-bi',
            'ro',
            'rof',
            'rof-tz',
            'ro-md',
            'ro-ro',
            'ru',
            'ru-by',
            'ru-kg',
            'ru-kz',
            'ru-md',
            'ru-ru',
            'ru-ua',
            'rw',
            'rwk',
            'rwk-tz',
            'rw-rw',
            'sa',
            'sah',
            'sah-ru',
            'saq',
            'saq-ke',
            'sat',
            'sat-in',
            'sa-in',
            'sbp',
            'sbp-tz',
            'sc',
            'sc-it',
            'sd',
            'sd-in',
            'sd-pk',
            'se',
            'seh',
            'seh-mz',
            'ses',
            'ses-ml',
            'se-fi',
            'se-no',
            'se-se',
            'sg',
            'sg-cf',
            'shi',
            'shi-ma',
            'si',
            'si-lk',
            'sk',
            'sk-sk',
            'sl',
            'sl-si',
            'sm',
            'smn',
            'smn-fi',
            'sms',
            'sms-fi',
            'sn',
            'sn-zw',
            'so',
            'so-dj',
            'so-et',
            'so-ke',
            'so-so',
            'sq',
            'sq-al',
            'sq-mk',
            'sq-xk',
            'sr',
            'sr-ba',
            'sr-cs',
            'sr-me',
            'sr-rs',
            'sr-xk',
            'ss',
            'st',
            'st-ls',
            'st-za',
            'su',
            'su-id',
            'sv',
            'sv-ax',
            'sv-fi',
            'sv-se',
            'sw',
            'sw-cd',
            'sw-ke',
            'sw-tz',
            'sw-ug',
            'sy',
            'syr',
            'syr-iq',
            'syr-sy',
            'szl',
            'szl-pl',
            'ta',
            'ta-in',
            'ta-lk',
            'ta-my',
            'ta-sg',
            'te',
            'teo',
            'teo-ke',
            'teo-ug',
            'te-in',
            'tg',
            'tg-tj',
            'th',
            'th-th',
            'ti',
            'ti-er',
            'ti-et',
            'tk',
            'tk-tm',
            'tl',
            'tn',
            'tn-bw',
            'tn-za',
            'to',
            'tok',
            'tok-001',
            'to-to',
            'ts',
            'tr',
            'tr-cy',
            'tr-tr',
            'tt',
            'tt-ru',
            'tw',
            'ty',
            'twq',
            'twq-ne',
            'tzm',
            'tzm-ma',
            'ug',
            'ug-cn',
            'uk',
            'uk-ua',
            'ur',
            'ur-in',
            'ur-pk',
            'uz',
            'uz-af',
            'uz-uz',
            'vai',
            'vai-lr',
            've',
            'vec',
            'vec-it',
            'vi',
            'vi-vn',
            'vmw',
            'vmw-mz',
            'vo',
            'vo-001',
            'vun',
            'vun-tz',
            'wa',
            'wae',
            'wae-ch',
            'wo',
            'wo-sn',
            'xh',
            'xh-za',
            'xnr',
            'xnr-in',
            'xog',
            'xog-ug',
            'yav',
            'yav-cm',
            'yi-ua',
            'yo',
            'yo-bj',
            'yo-ng',
            'yrl',
            'yrl-br',
            'yrl-co',
            'yrl-ve',
            'yue',
            'yue-cn',
            'yue-hk',
            'yue-mo',
            'zgh',
            'zgh-ma',
            'za',
            'za-cn',
            'zh',
            'zh-cn',
            'zh-hans',
            'zh-hant',
            'zh-hk',
            'zh-mo',
            'zh-my',
            'zh-sg',
            'zh-tw',
            'zu',
            'zu-za',
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'Map of object IDs to associated languages of object in the multi-language group.',
        examples: [null],
      }),
    primaryId: z
      .string()
      .meta({
        description: 'ID of the primary object in the multi-language group.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type UpdateLanguagesRequestVNext = z.infer<typeof UpdateLanguagesRequestVNextSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cms.pages.landing_pages.read': '',
        'cms.pages.site_pages.read': '',
        content: '',
        marketplace_validation: '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.pages.landing_pages.read': { user: ['public', 'private'], developer: true },
    'cms.pages.site_pages.read': { user: ['public', 'private'], developer: true },
    content: { portal: ['public', 'private'], developer: false },
    marketplace_validation: { developer: true },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsPages202609LandingPagesHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPageForwardPagingSchema,
})

export const postCmsPages202609LandingPagesHandler = defineHandler({
  json: PageSchema,
  response: PageSchema,
})

export const postCmsPages202609LandingPagesAbTestCreateVariationHandler = defineHandler({
  json: AbTestCreateRequestVNextSchema,
  response: PageSchema,
})

export const postCmsPages202609LandingPagesAbTestEndHandler = defineHandler({
  json: AbTestEndRequestVNextSchema,
})

export const postCmsPages202609LandingPagesAbTestRerunHandler = defineHandler({
  json: AbTestRerunRequestVNextSchema,
})

export const postCmsPages202609LandingPagesBatchArchiveHandler = defineHandler({
  json: BatchInputStringSchema,
  response: BatchResponsePageWithErrorsSchema,
})

export const postCmsPages202609LandingPagesBatchCreateHandler = defineHandler({
  json: BatchInputPageSchema,
  response: z.union([BatchResponsePageSchema, BatchResponsePageWithErrorsSchema]),
})

export const postCmsPages202609LandingPagesBatchReadHandler = defineHandler({
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: z.union([BatchResponsePageSchema, BatchResponsePageWithErrorsSchema]),
})

export const postCmsPages202609LandingPagesBatchUpdateHandler = defineHandler({
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputJsonNodeSchema,
  response: z.union([BatchResponsePageSchema, BatchResponsePageWithErrorsSchema]),
})

export const postCmsPages202609LandingPagesCloneHandler = defineHandler({
  json: ContentCloneRequestVNextSchema,
  response: PageSchema,
})

export const getCmsPages202609LandingPagesFoldersHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalContentFolderForwardPagingSchema,
})

export const postCmsPages202609LandingPagesFoldersHandler = defineHandler({
  json: ContentFolderSchema,
  response: ContentFolderSchema,
})

export const postCmsPages202609LandingPagesFoldersBatchArchiveHandler = defineHandler({
  json: BatchInputStringSchema,
  response: BatchResponseContentFolderWithErrorsSchema,
})

export const postCmsPages202609LandingPagesFoldersBatchCreateHandler = defineHandler({
  json: BatchInputContentFolderSchema,
  response: z.union([BatchResponseContentFolderSchema, BatchResponseContentFolderWithErrorsSchema]),
})

export const postCmsPages202609LandingPagesFoldersBatchReadHandler = defineHandler({
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: z.union([BatchResponseContentFolderSchema, BatchResponseContentFolderWithErrorsSchema]),
})

export const postCmsPages202609LandingPagesFoldersBatchUpdateHandler = defineHandler({
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputJsonNodeSchema,
  response: z.union([BatchResponseContentFolderSchema, BatchResponseContentFolderWithErrorsSchema]),
})

export const getCmsPages202609LandingPagesFoldersObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ContentFolderSchema,
})

export const deleteCmsPages202609LandingPagesFoldersObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const patchCmsPages202609LandingPagesFoldersObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: ContentFolderSchema,
  response: ContentFolderSchema,
})

export const getCmsPages202609LandingPagesFoldersObjectIdRevisionsHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalContentFolderVersionSchema,
})

export const getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdHandler = defineHandler(
  {
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      revisionId: z.string().meta({ examples: [null] }),
    }),
    response: ContentFolderVersionSchema,
  },
)

export const postCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      revisionId: z.string().meta({ examples: [null] }),
    }),
    response: ContentFolderSchema,
  })

export const postCmsPages202609LandingPagesMultiLanguageAttachToLangGroupHandler = defineHandler({
  json: AttachToLangPrimaryRequestVNextSchema,
})

export const postCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationHandler =
  defineHandler({ json: ContentLanguageCloneRequestVNextSchema, response: PageSchema })

export const postCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupHandler = defineHandler({
  json: DetachFromLangGroupRequestVNextSchema,
})

export const putCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryHandler = defineHandler({
  json: SetNewLanguagePrimaryRequestVNextSchema,
})

export const postCmsPages202609LandingPagesMultiLanguageUpdateLanguagesHandler = defineHandler({
  json: UpdateLanguagesRequestVNextSchema,
})

export const postCmsPages202609LandingPagesScheduleHandler = defineHandler({
  json: ContentScheduleRequestVNextSchema,
})

export const getCmsPages202609LandingPagesObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PageSchema,
})

export const deleteCmsPages202609LandingPagesObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const patchCmsPages202609LandingPagesObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: PageSchema,
  response: PageSchema,
})

export const getCmsPages202609LandingPagesObjectIdDraftHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  response: PageSchema,
})

export const patchCmsPages202609LandingPagesObjectIdDraftHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  json: PageSchema,
  response: PageSchema,
})

export const postCmsPages202609LandingPagesObjectIdDraftPushLiveHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
})

export const postCmsPages202609LandingPagesObjectIdDraftResetHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
})

export const getCmsPages202609LandingPagesObjectIdRevisionsHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPageVersionSchema,
})

export const getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    revisionId: z.string().meta({ examples: [null] }),
  }),
  response: PageVersionSchema,
})

export const postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      revisionId: z.string().meta({ examples: [null] }),
    }),
    response: PageSchema,
  })

export const postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      revisionId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    response: PageSchema,
  })

export const getCmsPages202609SitePagesHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPageForwardPagingSchema,
})

export const postCmsPages202609SitePagesHandler = defineHandler({
  json: PageSchema,
  response: PageSchema,
})

export const postCmsPages202609SitePagesAbTestCreateVariationHandler = defineHandler({
  json: AbTestCreateRequestVNextSchema,
  response: PageSchema,
})

export const postCmsPages202609SitePagesAbTestEndHandler = defineHandler({
  json: AbTestEndRequestVNextSchema,
})

export const postCmsPages202609SitePagesAbTestRerunHandler = defineHandler({
  json: AbTestRerunRequestVNextSchema,
})

export const postCmsPages202609SitePagesBatchArchiveHandler = defineHandler({
  json: BatchInputStringSchema,
  response: BatchResponsePageWithErrorsSchema,
})

export const postCmsPages202609SitePagesBatchCreateHandler = defineHandler({
  json: BatchInputPageSchema,
  response: z.union([BatchResponsePageSchema, BatchResponsePageWithErrorsSchema]),
})

export const postCmsPages202609SitePagesBatchReadHandler = defineHandler({
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: z.union([BatchResponsePageSchema, BatchResponsePageWithErrorsSchema]),
})

export const postCmsPages202609SitePagesBatchUpdateHandler = defineHandler({
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputJsonNodeSchema,
  response: z.union([BatchResponsePageSchema, BatchResponsePageWithErrorsSchema]),
})

export const postCmsPages202609SitePagesCloneHandler = defineHandler({
  json: ContentCloneRequestVNextSchema,
  response: PageSchema,
})

export const postCmsPages202609SitePagesMultiLanguageAttachToLangGroupHandler = defineHandler({
  json: AttachToLangPrimaryRequestVNextSchema,
})

export const postCmsPages202609SitePagesMultiLanguageCreateLanguageVariationHandler = defineHandler(
  { json: ContentLanguageCloneRequestVNextSchema, response: PageSchema },
)

export const postCmsPages202609SitePagesMultiLanguageDetachFromLangGroupHandler = defineHandler({
  json: DetachFromLangGroupRequestVNextSchema,
})

export const putCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryHandler = defineHandler({
  json: SetNewLanguagePrimaryRequestVNextSchema,
})

export const postCmsPages202609SitePagesMultiLanguageUpdateLanguagesHandler = defineHandler({
  json: UpdateLanguagesRequestVNextSchema,
})

export const postCmsPages202609SitePagesScheduleHandler = defineHandler({
  json: ContentScheduleRequestVNextSchema,
})

export const getCmsPages202609SitePagesObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    property: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PageSchema,
})

export const deleteCmsPages202609SitePagesObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const patchCmsPages202609SitePagesObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: PageSchema,
  response: PageSchema,
})

export const getCmsPages202609SitePagesObjectIdDraftHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  response: PageSchema,
})

export const patchCmsPages202609SitePagesObjectIdDraftHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  json: PageSchema,
  response: PageSchema,
})

export const postCmsPages202609SitePagesObjectIdDraftPushLiveHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
})

export const postCmsPages202609SitePagesObjectIdDraftResetHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
})

export const getCmsPages202609SitePagesObjectIdRevisionsHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPageVersionSchema,
})

export const getCmsPages202609SitePagesObjectIdRevisionsRevisionIdHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    revisionId: z.string().meta({ examples: [null] }),
  }),
  response: PageVersionSchema,
})

export const postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    revisionId: z.string().meta({ examples: [null] }),
  }),
  response: PageSchema,
})

export const postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      revisionId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    response: PageSchema,
  })
