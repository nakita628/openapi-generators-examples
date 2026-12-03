import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PatchRequestSchema,
  PlanRequestPOSTSchema,
  SubscriptionActivateRequestSchema,
  SubscriptionCancelRequestSchema,
  SubscriptionCaptureRequestSchema,
  SubscriptionRequestPostSchema,
  SubscriptionReviseRequestSchema,
  SubscriptionSuspendRequestSchema,
  UpdatePricingSchemesListRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/billing/plans',
    sValidator(
      'query',
      type({
        'product_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 20'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100000'),
        'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'prefer?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans',
    sValidator('header', type({ 'prefer?': 'string', 'paypal-request-id?': 'string' })),
    sValidator('json', PlanRequestPOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/plans/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/billing/plans/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/billing/plans/:id/activate', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v1/billing/plans/:id/deactivate', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/billing/plans/:id/update-pricing-schemes',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdatePricingSchemesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions',
    sValidator('header', type({ 'prefer?': 'string', 'paypal-request-id?': 'string' })),
    sValidator('json', SubscriptionRequestPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/billing/subscriptions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/revise',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SubscriptionReviseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/suspend',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SubscriptionSuspendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/cancel',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SubscriptionCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/activate',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SubscriptionActivateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/capture',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'paypal-request-id?': 'string' })),
    sValidator('json', SubscriptionCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id/transactions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        start_time: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        end_time: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
