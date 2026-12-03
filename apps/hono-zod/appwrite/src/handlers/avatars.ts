import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const avatarsHandler = new Hono()
  .get(
    '/avatars/browsers/:code',
    sValidator(
      'param',
      z.object({
        code: z.enum([
          'aa',
          'an',
          'ch',
          'ci',
          'cm',
          'cr',
          'ff',
          'sf',
          'mf',
          'ps',
          'oi',
          'om',
          'op',
          'on',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/credit-cards/:code',
    sValidator(
      'param',
      z.object({
        code: z.enum([
          'amex',
          'argencard',
          'cabal',
          'cencosud',
          'diners',
          'discover',
          'elo',
          'hipercard',
          'jcb',
          'mastercard',
          'naranja',
          'targeta-shopping',
          'unionpay',
          'visa',
          'mir',
          'maestro',
          'rupay',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/avatars/favicon', sValidator('query', z.object({ url: z.url() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/avatars/flags/:code',
    sValidator(
      'param',
      z.object({
        code: z.enum([
          'af',
          'ao',
          'al',
          'ad',
          'ae',
          'ar',
          'am',
          'ag',
          'au',
          'at',
          'az',
          'bi',
          'be',
          'bj',
          'bf',
          'bd',
          'bg',
          'bh',
          'bs',
          'ba',
          'by',
          'bz',
          'bo',
          'br',
          'bb',
          'bn',
          'bt',
          'bw',
          'cf',
          'ca',
          'ch',
          'cl',
          'cn',
          'ci',
          'cm',
          'cd',
          'cg',
          'co',
          'km',
          'cv',
          'cr',
          'cu',
          'cy',
          'cz',
          'de',
          'dj',
          'dm',
          'dk',
          'do',
          'dz',
          'ec',
          'eg',
          'er',
          'es',
          'ee',
          'et',
          'fi',
          'fj',
          'fr',
          'fm',
          'ga',
          'gb',
          'ge',
          'gh',
          'gn',
          'gm',
          'gw',
          'gq',
          'gr',
          'gd',
          'gt',
          'gy',
          'hn',
          'hr',
          'ht',
          'hu',
          'id',
          'in',
          'ie',
          'ir',
          'iq',
          'is',
          'il',
          'it',
          'jm',
          'jo',
          'jp',
          'kz',
          'ke',
          'kg',
          'kh',
          'ki',
          'kn',
          'kr',
          'kw',
          'la',
          'lb',
          'lr',
          'ly',
          'lc',
          'li',
          'lk',
          'ls',
          'lt',
          'lu',
          'lv',
          'ma',
          'mc',
          'md',
          'mg',
          'mv',
          'mx',
          'mh',
          'mk',
          'ml',
          'mt',
          'mm',
          'me',
          'mn',
          'mz',
          'mr',
          'mu',
          'mw',
          'my',
          'na',
          'ne',
          'ng',
          'ni',
          'nl',
          'no',
          'np',
          'nr',
          'nz',
          'om',
          'pk',
          'pa',
          'pe',
          'ph',
          'pw',
          'pg',
          'pl',
          'pf',
          'kp',
          'pt',
          'py',
          'qa',
          'ro',
          'ru',
          'rw',
          'sa',
          'sd',
          'sn',
          'sg',
          'sb',
          'sl',
          'sv',
          'sm',
          'so',
          'rs',
          'ss',
          'st',
          'sr',
          'sk',
          'si',
          'se',
          'sz',
          'sc',
          'sy',
          'td',
          'tg',
          'th',
          'tj',
          'tm',
          'tl',
          'to',
          'tt',
          'tn',
          'tr',
          'tv',
          'tz',
          'ug',
          'ua',
          'uy',
          'us',
          'uz',
          'va',
          'vc',
          've',
          'vn',
          'vu',
          'ws',
          'ye',
          'za',
          'zm',
          'zw',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/image',
    sValidator(
      'query',
      z.object({
        url: z.url(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(400)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(400)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/initials',
    sValidator(
      'query',
      z.object({
        name: z.string().default('').exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(500)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(500)
          .exactOptional(),
        background: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatars/qr',
    sValidator(
      'query',
      z.object({
        text: z.string(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(400)
          .exactOptional(),
        margin: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        download: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
