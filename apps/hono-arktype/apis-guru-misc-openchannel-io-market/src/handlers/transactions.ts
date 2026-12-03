import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transactionId',
    sValidator('param', type({ transactionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId',
    sValidator('param', type({ transactionId: 'string' })),
    sValidator('query', type({ 'customData?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId',
    sValidator('param', type({ transactionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
