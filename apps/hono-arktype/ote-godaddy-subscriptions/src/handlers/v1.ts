import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SubscriptionUpdateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/subscriptions',
    sValidator(
      'query',
      type({
        'productGroupKeys?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includes?': "'addons' | 'relations'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'sort?': "'expiresAt' | '-expiresAt'",
      }),
    ),
    sValidator('header', type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/productGroups',
    sValidator('header', type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'x-shopper-id?': 'string', 'x-market-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('header', type({ 'x-shopper-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', SubscriptionUpdateSchema),
    sValidator(
      'form',
      type({
        'paymentProfileId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Unique identifier of the payment profile you want to be used for automatic renewal',
          ),
        'renewAuto?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not you want the Subscription renew automatically'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
