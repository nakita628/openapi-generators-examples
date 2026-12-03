import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get('/v1/emoji/auto-emojify', sValidator('query', v.object({ text: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/emoji/suggestions', sValidator('query', v.object({ text: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/images/animate',
    sValidator('query', v.object({ url: v.string(), type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/images/logo', sValidator('query', v.object({ domain: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/images/quote',
    sValidator(
      'query',
      v.object({
        quote: v.string(),
        author: v.string(),
        fontSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        quoteFont: v.string(),
        quoteFontColor: v.string(),
        authorFont: v.string(),
        authorFontColor: v.string(),
        enableHighlight: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        highlightColor: v.string(),
        bgType: v.string(),
        backgroundColor: v.string(),
        gradientType: v.string(),
        gradientColor1: v.string(),
        gradientColor2: v.string(),
        brandLogo: v.string(),
        animation: v.string(),
        showQuoteMark: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/link/cta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/link/short-link',
    sValidator(
      'query',
      v.object({
        url: v.string(),
        cta: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/search/trending',
    sValidator(
      'query',
      v.partial(
        v.object({
          green: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          latin: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/auto-hashtag',
    sValidator(
      'query',
      v.object({
        post: v.string(),
        maxHashtags: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
        hashtagPosition: v.optional(v.string(), 'auto'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/hashtag-suggestions',
    sValidator('query', v.object({ text: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/history/:hashtag',
    sValidator('param', v.object({ hashtag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/multiple-hashtags',
    sValidator(
      'query',
      v.object({
        tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
