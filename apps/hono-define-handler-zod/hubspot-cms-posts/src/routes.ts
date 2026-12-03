import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
          'An array of colors used in the gradient. Each color is represented as an RGBA value, defining the color stops in the gradient effect.',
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
          "A string indicating the unit of measurement for the size. Valid values include 'CM', 'MM', 'Q', 'IN', 'PC', 'PT', 'PX', 'EM', 'EX', 'CH', 'REM', 'LH', 'VW', 'VH', 'VMIN', 'VMAX', and 'PERCENTAGE'.",
        examples: [null],
      }),
    value: z
      .number()
      .meta({
        description: 'A numeric value representing the magnitude of the size.',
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
      .meta({ description: 'Boolean indicating if the breakpoint is visible.', examples: [null] }),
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
      .meta({ description: 'Breakpoint CSS styles for margin, padding, etc...', examples: [null] })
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
      .meta({ description: 'The CSS class applied to the row.', examples: [null] }),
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
        description: 'The cells contained within the layout section, defining its structure.',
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
    name: z
      .string()
      .meta({ description: 'The name assigned to the layout section.', examples: [null] }),
    params: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'Additional parameters for the layout section, typically used for configuration.',
        examples: [null],
      }),
    rowMetaData: z
      .array(RowMetaDataSchema)
      .meta({
        description: 'Metadata associated with the rows in the layout section.',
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
      .meta({ description: 'The number of rows in the layout section.', examples: [null] }),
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
          'If True, the variant will not show up in your dashboard, although the post could still be live.',
        examples: [null],
      }),
    authorName: z
      .string()
      .meta({
        description:
          "The name of the user who last published the blog post. For posts that haven't been published yet, this property will reflect the user who initially created the draft.",
        examples: [null],
      }),
    campaign: z
      .string()
      .meta({
        description: 'The GUID of the marketing campaign this page is a part of.',
        examples: [null],
      }),
    campaignName: z
      .string()
      .meta({ description: 'Name of the associated marketing campaign.', examples: [null] }),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp (ISO8601 format) when this Blog Post was created.',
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
    name: z
      .string()
      .meta({
        description: 'The internal name of the content language variation.',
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
        description: 'The set of rules governing public access to this language variation.',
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
    slug: z
      .string()
      .meta({
        description:
          'The path of the this page. This field is appended to the domain to construct the url of this page.',
        examples: [null],
      }),
    state: z
      .string()
      .meta({
        description:
          'An ENUM describing the current state of this page.\n\nMaximum string length: 25',
        examples: [null],
      }),
    tagIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'An array of tag identifiers associated with this language variation.',
        examples: [null],
      })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp (ISO8601 format) when this Blog Post was updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContentLanguageVariation = z.infer<typeof ContentLanguageVariationSchema>

export const BlogPostSchema = z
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
        description:
          'The status of the AB test associated with this blog post, if applicable\n\nAvailable options: automated_loser_variant, automated_master, automated_variant, loser_variant, mab_master, mab_variant, master, variant',
        examples: [null],
      }),
    abTestId: z
      .string()
      .meta({
        description: 'The ID of the AB test associated with this page, if applicable',
        examples: [null],
      }),
    archivedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The timestamp (ISO8601 format) when this Blog Post was deleted.',
        examples: [null],
      }),
    archivedInDashboard: z
      .boolean()
      .meta({
        description:
          'If True, the post will not show up in your dashboard, although the post could still be live.',
        examples: [null],
      }),
    attachedStylesheets: z
      .array(
        z.record(z.string(), z.object({}).meta({ examples: [null] })).meta({ examples: [null] }),
      )
      .meta({
        description:
          'List of stylesheets to attach to this blog post. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
        examples: [null],
      }),
    authorName: z
      .string()
      .meta({ description: 'The name of the user that updated this Blog Post.', examples: [null] }),
    blogAuthorId: z
      .string()
      .meta({
        description: 'The ID of the Blog Author associated with this Blog Post.',
        examples: [null],
      }),
    campaign: z
      .string()
      .meta({
        description: 'The GUID of the marketing campaign this Blog Post is a part of.',
        examples: [null],
      }),
    categoryId: z
      .int32()
      .meta({ description: 'ID of the type of object this is. Should always .', examples: [null] }),
    contentGroupId: z
      .string()
      .meta({
        description: 'The ID of the parent Blog this Blog Post is associated with.',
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
        description: 'An ENUM descibing the type of this object. Should always be BLOG_POST.',
        examples: [null],
      }),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp (ISO8601 format) when this Blog Post was created.',
        examples: [null],
      }),
    createdById: z
      .string()
      .meta({ description: 'The ID of the user that created this Blog Post.', examples: [null] }),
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
        description:
          'A generated ENUM descibing the current state of this Blog Post. Should always match state.',
        examples: [null],
      }),
    currentlyPublished: z
      .boolean()
      .meta({ description: 'Whether the post is published (true or false)', examples: [null] }),
    domain: z
      .string()
      .meta({
        description:
          'The domain this Blog Post will resolve to. If null, the Blog Post will default to the domain of the ParentBlog.',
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
        description: 'The ID of the HubDB table this Blog Post references, if applicable',
        examples: [null],
      }),
    enableDomainStylesheets: z
      .boolean()
      .meta({
        description:
          'Boolean to determine whether or not the styles from the template should be applied.',
        examples: [null],
      }),
    enableGoogleAmpOutputOverride: z
      .boolean()
      .meta({
        description: 'Boolean to allow overriding the AMP settings for the blog.',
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
      .meta({ description: 'The featuredImage of this Blog Post.', examples: [null] }),
    featuredImageAltText: z
      .string()
      .meta({ description: 'Alt Text of the featuredImage.', examples: [null] }),
    folderId: z
      .string()
      .meta({ description: 'Unique identifier of associated folder', examples: [null] }),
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
    htmlTitle: z
      .string()
      .meta({ description: 'The html title of this Blog Post.', examples: [null] }),
    id: z.string().meta({ description: 'The unique ID of the Blog Post.', examples: [null] }),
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
          'The explicitly defined ISO 639 language code of the Blog Post. If null, the Blog Post will default to the language of the ParentBlog.',
        examples: [null],
      }),
    layoutSections: z
      .record(z.string(), LayoutSectionSchema)
      .meta({
        description: 'A structure detailing the layout sections of the blog post.',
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
      .meta({ description: 'Unique identifier of the MAB Experiment', examples: [null] }),
    metaDescription: z
      .string()
      .meta({
        description: 'A description that goes in <meta> tag on the page.',
        examples: [null],
      }),
    name: z.string().meta({ description: 'The internal name of the Blog Post.', examples: [null] }),
    pageExpiryDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The date at which this blog post should expire and begin redirecting to another url or page.',
        examples: [null],
      }),
    pageExpiryEnabled: z
      .boolean()
      .meta({
        description:
          'Boolean describing if the page expiration feature is enabled for this blog post.',
        examples: [null],
      }),
    pageExpiryRedirectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The ID of another page this blog post's url should redirect to once this blog post expires. Should only set this or pageExpiryRedirectUrl.",
        examples: [null],
      }),
    pageExpiryRedirectUrl: z
      .string()
      .meta({
        description:
          "The URL this blog post's url should redirect to once it expires. Should only set this or pageExpiryRedirectId.",
        examples: [null],
      }),
    password: z
      .string()
      .meta({
        description:
          'Set this to create a password protected page. Entering the password will be required to view the page.',
        examples: [null],
      }),
    postBody: z.string().meta({ description: 'The HTML of the main post body.', examples: [null] }),
    postSummary: z
      .string()
      .meta({
        description: 'The summary of the blog post that will appear on the main listing page.',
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
        description: 'The date (ISO8601 format) the blog post is to be published at.',
        examples: [null],
      }),
    publishImmediately: z
      .boolean()
      .meta({
        description:
          'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
        examples: [null],
      }),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the blog post was published, in ISO 8601 format.',
        examples: [null],
      }),
    rssBody: z
      .string()
      .meta({ description: 'The contents of the RSS body for this Blog Post.', examples: [null] }),
    rssSummary: z
      .string()
      .meta({
        description: 'The contents of the RSS summary for this Blog Post.',
        examples: [null],
      }),
    slug: z
      .string()
      .meta({
        description:
          'The path of the this blog post. This field is appended to the domain to construct the url of this post.',
        examples: [null],
      }),
    state: z
      .string()
      .max(25)
      .meta({
        description: 'An ENUM descibing the current state of this Blog Post.',
        examples: [null],
      }),
    tagIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'List of IDs for the tags associated with this Blog Post.',
        examples: [null],
      }),
    themeSettingsValues: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description: 'A collection of settings specific to the theme applied to the blog post.',
        examples: [null],
      }),
    translatedFromId: z
      .string()
      .meta({
        description: 'ID of the primary blog post this object was translated from.',
        examples: [null],
      }),
    translations: z
      .record(z.string(), ContentLanguageVariationSchema)
      .meta({
        description:
          'A map of translations for the blog post, each associated with a specific language variation.',
        examples: [null],
      }),
    updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp (ISO8601 format) when this Blog Post was updated.',
        examples: [null],
      }),
    updatedById: z
      .string()
      .meta({ description: 'The ID of the user that updated this Blog Post.', examples: [null] }),
    url: z
      .string()
      .meta({
        description: 'A generated field representing the URL of this blog post.',
        examples: [null],
      }),
    useFeaturedImage: z
      .boolean()
      .meta({
        description: 'Boolean to determine if this post should use a featuredImage.',
        examples: [null],
      }),
    widgetContainers: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'A data structure containing the data for all the modules inside the containers for this post. This will only be populated if the page has widget containers.',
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

export type BlogPost = z.infer<typeof BlogPostSchema>

export const BatchInputBlogPostSchema = z
  .object({
    inputs: z.array(BlogPostSchema).meta({ description: 'Blog posts to input.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchInputBlogPost = z.infer<typeof BatchInputBlogPostSchema>

export const BatchInputJsonNodeSchema = z
  .object({
    inputs: z
      .array(z.object({}).meta({ examples: [null] }))
      .meta({ description: 'JSON nodes to input.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchInputJsonNode = z.infer<typeof BatchInputJsonNodeSchema>

export const BatchInputStringSchema = z
  .object({
    inputs: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'Strings to input.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchInputString = z.infer<typeof BatchInputStringSchema>

export const BatchResponseBlogPostSchema = z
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
      .array(BlogPostSchema)
      .meta({ description: 'Results of batch operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation start.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'Status of batch operation.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseBlogPost = z.infer<typeof BatchResponseBlogPostSchema>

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

export const BatchResponseBlogPostWithErrorsSchema = z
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
      .array(BlogPostSchema)
      .meta({ description: 'Results of batch operation.', examples: [null] }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of batch operation start.', examples: [null] }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({ description: 'Status of batch operation.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseBlogPostWithErrors = z.infer<typeof BatchResponseBlogPostWithErrorsSchema>

export const BlogPostLanguageCloneRequestVNextSchema = z
  .object({
    id: z.string().meta({ description: 'ID of blog post to clone.', examples: [null] }),
    language: z
      .string()
      .meta({ description: 'Target language of new variant.', examples: [null] })
      .exactOptional(),
    usePublished: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the published version of the blog post should be used for cloning. If true, the published version is used; otherwise, the draft version is used.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type BlogPostLanguageCloneRequestVNext = z.infer<
  typeof BlogPostLanguageCloneRequestVNextSchema
>

export const VersionUserSchema = z
  .object({
    email: z.string().meta({ description: 'The email address of the user.', examples: [null] }),
    fullName: z
      .string()
      .meta({ description: 'The first and last name of the User.', examples: [null] }),
    id: z.string().meta({ description: 'The unique ID of the User.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type VersionUser = z.infer<typeof VersionUserSchema>

export const BlogPostVersionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this specific version of the blog post.',
        examples: [null],
      }),
    object: BlogPostSchema,
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this version of the blog post was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    user: VersionUserSchema,
  })
  .meta({ examples: [null] })

export type BlogPostVersion = z.infer<typeof BlogPostVersionSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token representing the paging cursor of the last successfully read resource. This token is used to fetch the next set of results in a paged response.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description:
          'A string URL that provides the link to the next page of results in a paged response.',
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

export const CollectionResponseWithTotalBlogPostForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(BlogPostSchema)
      .meta({ description: 'Collection of blog posts.', examples: [null] }),
    total: z.int32().meta({ description: 'Total number of blog posts.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalBlogPostForwardPaging = z.infer<
  typeof CollectionResponseWithTotalBlogPostForwardPagingSchema
>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description: 'A string token that represents the cursor for the previous page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides the link to access the previous page of results.',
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

export const VersionBlogPostSchema = z
  .object({
    id: z.string().meta({ description: 'The id of the version.', examples: [null] }),
    object: BlogPostSchema,
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp (ISO8601 format) when this version of the Blog Post was updated.',
        examples: [null],
      }),
    user: VersionUserSchema,
  })
  .meta({ examples: [null] })

export type VersionBlogPost = z.infer<typeof VersionBlogPostSchema>

export const CollectionResponseWithTotalBlogPostVersionSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(VersionBlogPostSchema)
      .meta({
        description:
          'An array containing the individual blog post versions. Each item in the array represents a specific version of a blog post.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'The total number of blog post versions available. This is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalBlogPostVersion = z.infer<
  typeof CollectionResponseWithTotalBlogPostVersionSchema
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

export const CursorPagedResultBlogAuthorLongSchema = z.object({}).meta({ examples: [null] })

export type CursorPagedResultBlogAuthorLong = z.infer<typeof CursorPagedResultBlogAuthorLongSchema>

export const CursorPagedResultBlogPostLongSchema = z.object({}).meta({ examples: [null] })

export type CursorPagedResultBlogPostLong = z.infer<typeof CursorPagedResultBlogPostLongSchema>

export const CursorPagedResultTagLongSchema = z.object({}).meta({ examples: [null] })

export type CursorPagedResultTagLong = z.infer<typeof CursorPagedResultTagLongSchema>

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
      scopes: { 'cms.blogs.blog_posts.read': '', content: '' },
    },
  },
  'x-hubspot-app-availability': {
    'cms.blogs.blog_posts.read': { user: ['public', 'private'], developer: false },
    content: { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsBlogs202609AuthorsCursorHandler = defineHandler({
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
  response: CursorPagedResultBlogAuthorLongSchema,
})

export const getCmsBlogs202609AuthorsCursorQueryHandler = defineHandler({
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
  response: CursorPagedResultBlogAuthorLongSchema,
})

export const getCmsBlogs202609PostsHandler = defineHandler({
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
  response: CollectionResponseWithTotalBlogPostForwardPagingSchema,
})

export const postCmsBlogs202609PostsHandler = defineHandler({
  json: BlogPostSchema,
  response: BlogPostSchema,
})

export const postCmsBlogs202609PostsBatchArchiveHandler = defineHandler({
  json: BatchInputStringSchema,
  response: BatchResponseBlogPostWithErrorsSchema,
})

export const postCmsBlogs202609PostsBatchCreateHandler = defineHandler({
  json: BatchInputBlogPostSchema,
  response: z.union([BatchResponseBlogPostSchema, BatchResponseBlogPostWithErrorsSchema]),
})

export const postCmsBlogs202609PostsBatchReadHandler = defineHandler({
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: z.union([BatchResponseBlogPostSchema, BatchResponseBlogPostWithErrorsSchema]),
})

export const postCmsBlogs202609PostsBatchUpdateHandler = defineHandler({
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputJsonNodeSchema,
  response: z.union([BatchResponseBlogPostSchema, BatchResponseBlogPostWithErrorsSchema]),
})

export const postCmsBlogs202609PostsCloneHandler = defineHandler({
  json: ContentCloneRequestVNextSchema,
  response: BlogPostSchema,
})

export const getCmsBlogs202609PostsCursorHandler = defineHandler({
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
  response: CursorPagedResultBlogPostLongSchema,
})

export const getCmsBlogs202609PostsCursorQueryHandler = defineHandler({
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
  response: CursorPagedResultBlogPostLongSchema,
})

export const postCmsBlogs202609PostsMultiLanguageAttachToLangGroupHandler = defineHandler({
  json: AttachToLangPrimaryRequestVNextSchema,
})

export const postCmsBlogs202609PostsMultiLanguageCreateLanguageVariationHandler = defineHandler({
  json: BlogPostLanguageCloneRequestVNextSchema,
  response: BlogPostSchema,
})

export const postCmsBlogs202609PostsMultiLanguageDetachFromLangGroupHandler = defineHandler({
  json: DetachFromLangGroupRequestVNextSchema,
})

export const putCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryHandler = defineHandler({
  json: SetNewLanguagePrimaryRequestVNextSchema,
})

export const postCmsBlogs202609PostsMultiLanguageUpdateLanguagesHandler = defineHandler({
  json: UpdateLanguagesRequestVNextSchema,
})

export const postCmsBlogs202609PostsScheduleHandler = defineHandler({
  json: ContentScheduleRequestVNextSchema,
})

export const getCmsBlogs202609PostsObjectIdHandler = defineHandler({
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
  response: BlogPostSchema,
})

export const deleteCmsBlogs202609PostsObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const patchCmsBlogs202609PostsObjectIdHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BlogPostSchema,
  response: BlogPostSchema,
})

export const getCmsBlogs202609PostsObjectIdDraftHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  response: BlogPostSchema,
})

export const patchCmsBlogs202609PostsObjectIdDraftHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
  json: BlogPostSchema,
  response: BlogPostSchema,
})

export const postCmsBlogs202609PostsObjectIdDraftPushLiveHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
})

export const postCmsBlogs202609PostsObjectIdDraftResetHandler = defineHandler({
  param: z.object({ objectId: z.string().meta({ examples: [null] }) }),
})

export const getCmsBlogs202609PostsObjectIdRevisionsHandler = defineHandler({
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
  response: CollectionResponseWithTotalBlogPostVersionSchema,
})

export const getCmsBlogs202609PostsObjectIdRevisionsRevisionIdHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    revisionId: z.string().meta({ examples: [null] }),
  }),
  response: BlogPostVersionSchema,
})

export const postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    revisionId: z.string().meta({ examples: [null] }),
  }),
  response: BlogPostSchema,
})

export const postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      revisionId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    response: BlogPostSchema,
  })

export const getCmsBlogs202609TagsCursorHandler = defineHandler({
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
  response: CursorPagedResultTagLongSchema,
})

export const getCmsBlogs202609TagsCursorQueryHandler = defineHandler({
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
  response: CursorPagedResultTagLongSchema,
})
