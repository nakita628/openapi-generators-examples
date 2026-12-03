import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const gsiHandler = new Hono()
  .get(
    '/gsi/bestHour',
    sValidator(
      'query',
      type({
        'zip?': 'string',
        'key?': 'string',
        'timeframe?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'hours?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gsi/dispatch',
    sValidator('query', type({ 'zip?': 'string', 'key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/gsi/marketdata', sValidator('query', type({ 'zip?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/gsi/prediction',
    sValidator('query', type({ 'zip?': 'string', 'key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
