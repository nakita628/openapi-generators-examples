import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        product_id: z.string().min(6).max(50).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        total_required: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ prefer: z.string().default('return=minimal').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans',
    sValidator(
      'header',
      z.object({
        prefer: z.string().default('return=minimal').exactOptional(),
        'paypal-request-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', PlanRequestPOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/plans/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/billing/plans/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/activate',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/deactivate',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/update-pricing-schemes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdatePricingSchemesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions',
    sValidator(
      'header',
      z.object({
        prefer: z.string().default('return=minimal').exactOptional(),
        'paypal-request-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', SubscriptionRequestPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().min(1).max(100).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/billing/subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/revise',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SubscriptionReviseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/suspend',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SubscriptionSuspendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/cancel',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SubscriptionCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/activate',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SubscriptionActivateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/capture',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'paypal-request-id': z.string().exactOptional() })),
    sValidator('json', SubscriptionCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id/transactions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        start_time: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64),
        end_time: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
