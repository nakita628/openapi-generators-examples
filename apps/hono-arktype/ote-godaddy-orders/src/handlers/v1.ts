import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/orders',
    sValidator(
      'query',
      type({
        'periodStart?': 'string',
        'periodEnd?': 'string',
        'domain?': 'string',
        'productGroupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'paymentProfileId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parentOrderId?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'sort?':
          "'createdAt' | '-createdAt' | 'orderId' | '-orderId' | 'pricing.total' | '-pricing.total'",
      }),
    ),
    sValidator('header', type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderId',
    sValidator('param', type({ orderId: 'string' })),
    sValidator('header', type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
