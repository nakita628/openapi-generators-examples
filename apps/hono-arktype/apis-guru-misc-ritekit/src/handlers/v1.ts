import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get('/v1/emoji/auto-emojify', sValidator('query', type({ text: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/emoji/suggestions', sValidator('query', type({ text: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/images/animate',
    sValidator('query', type({ url: 'string', type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/images/logo', sValidator('query', type({ domain: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/images/quote',
    sValidator(
      'query',
      type({
        quote: 'string',
        author: 'string',
        fontSize: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        quoteFont: 'string',
        quoteFontColor: 'string',
        authorFont: 'string',
        authorFontColor: 'string',
        enableHighlight: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        highlightColor: 'string',
        bgType: 'string',
        backgroundColor: 'string',
        gradientType: 'string',
        gradientColor1: 'string',
        gradientColor2: 'string',
        brandLogo: 'string',
        animation: 'string',
        'showQuoteMark?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/link/cta', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/link/short-link',
    sValidator(
      'query',
      type({
        url: 'string',
        cta: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/search/trending',
    sValidator(
      'query',
      type({
        'green?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'latin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/auto-hashtag',
    sValidator(
      'query',
      type({
        post: 'string',
        'maxHashtags?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'hashtagPosition?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/stats/hashtag-suggestions', sValidator('query', type({ text: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/stats/history/:hashtag', sValidator('param', type({ hashtag: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/stats/multiple-hashtags',
    sValidator(
      'query',
      type({
        tags: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
