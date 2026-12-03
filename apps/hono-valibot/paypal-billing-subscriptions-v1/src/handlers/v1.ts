import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        product_id: v.optional(v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(50))),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(20),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        total_required: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    sValidator('header', v.object({ prefer: v.optional(v.string(), 'return=minimal') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans',
    sValidator(
      'header',
      v.object({
        prefer: v.optional(v.string(), 'return=minimal'),
        'paypal-request-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', PlanRequestPOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/plans/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/billing/plans/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/activate',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/deactivate',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/update-pricing-schemes',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdatePricingSchemesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions',
    sValidator(
      'header',
      v.object({
        prefer: v.optional(v.string(), 'return=minimal'),
        'paypal-request-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', SubscriptionRequestPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ fields: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/billing/subscriptions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/revise',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SubscriptionReviseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/suspend',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SubscriptionSuspendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/cancel',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SubscriptionCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/activate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SubscriptionActivateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/capture',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'paypal-request-id': v.string() }))),
    sValidator('json', SubscriptionCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id/transactions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        start_time: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
