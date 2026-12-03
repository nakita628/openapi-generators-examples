import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const infoHandler = new Hono()
  .get('/info/api', sValidator('query', type({ 'api_key?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/info/stat/',
    sValidator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/:zone',
    sValidator('param', type({ zone: 'string' })),
    sValidator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/info/tld/', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/tld/:zone',
    sValidator('param', type({ zone: 'string' })),
    sValidator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
