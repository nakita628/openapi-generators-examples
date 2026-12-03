import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const offerManagerHandler = new Hono()
  .get(
    '/offer-manager/pvt/offers',
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fq?': 'string',
        accountName: 'string',
        environment: 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offer-manager/pvt/product/:productId',
    sValidator('param', type({ productId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offer-manager/pvt/product/:productId/sku/:skuId',
    sValidator('param', type({ productId: 'string', skuId: 'string' })),
    sValidator('query', type({ accountName: 'string', environment: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
