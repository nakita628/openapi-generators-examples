import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get('/v1/emoji/auto-emojify', sValidator('query', z.object({ text: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/emoji/suggestions', sValidator('query', z.object({ text: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/images/animate',
    sValidator('query', z.object({ url: z.string(), type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/images/logo', sValidator('query', z.object({ domain: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/images/quote',
    sValidator(
      'query',
      z.object({
        quote: z.string(),
        author: z.string(),
        fontSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        quoteFont: z.string(),
        quoteFontColor: z.string(),
        authorFont: z.string(),
        authorFontColor: z.string(),
        enableHighlight: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        highlightColor: z.string(),
        bgType: z.string(),
        backgroundColor: z.string(),
        gradientType: z.string(),
        gradientColor1: z.string(),
        gradientColor2: z.string(),
        brandLogo: z.string(),
        animation: z.string(),
        showQuoteMark: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/link/cta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/link/short-link',
    sValidator(
      'query',
      z.object({
        url: z.string(),
        cta: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/search/trending',
    sValidator(
      'query',
      z.object({ green: z.stringbool().exactOptional(), latin: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/auto-hashtag',
    sValidator(
      'query',
      z.object({
        post: z.string(),
        maxHashtags: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(2)
          .exactOptional(),
        hashtagPosition: z.string().default('auto').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/hashtag-suggestions',
    sValidator('query', z.object({ text: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/history/:hashtag',
    sValidator('param', z.object({ hashtag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/multiple-hashtags',
    sValidator(
      'query',
      z.object({
        tags: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
