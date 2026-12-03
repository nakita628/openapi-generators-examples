import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listsHandler = new Hono()
  .get(
    '/lists/best-sellers/history.json',
    sValidator(
      'query',
      type({
        'age-group?': 'string',
        'author?': 'string',
        'contributor?': 'string',
        'isbn?': 'string',
        'price?': 'string',
        'publisher?': 'string',
        'title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/names.:format',
    sValidator('param', type({ format: "'json' | 'jsonp'" })),
    sValidator('query', type({ 'api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/overview.:format',
    sValidator('param', type({ format: "'json' | 'jsonp'" })),
    sValidator('query', type({ 'published_date?': 'string', 'api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:date/:list.json',
    sValidator('param', type({ date: 'string', list: 'string' })),
    sValidator(
      'query',
      type({
        'isbn?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'list-name?': 'string',
        'published-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bestsellers-date?': 'string',
        'weeks-on-list?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rank?': 'string',
        'rank-last-week?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer % 20'),
        'sort-order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
