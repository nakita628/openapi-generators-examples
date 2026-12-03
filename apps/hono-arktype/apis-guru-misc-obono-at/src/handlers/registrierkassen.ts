import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AbschlussbelegdatenSchema, BelegdatenSchema } from '../components'

export const registrierkassenHandler = new Hono()
  .get(
    '/registrierkassen/:registrierkasseUuid',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrierkassen/:registrierkasseUuid/abschluss',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    sValidator('json', AbschlussbelegdatenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    sValidator(
      'query',
      type({
        format: "'export' | 'beleg' | 'uuidlist'",
        'order?': "'asc' | 'desc'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': 'string',
        'after?': 'string',
        'gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    sValidator('param', type({ registrierkasseUuid: 'string', belegUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    sValidator('param', type({ registrierkasseUuid: 'string', belegUuid: 'string' })),
    sValidator('json', BelegdatenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/dep',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/monatsbelege',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    sValidator(
      'query',
      type({
        'year?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'month?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
