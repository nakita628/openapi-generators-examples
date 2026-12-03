import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SubscriptionIdSchema,
  SubscriptionHistoryActionQuerySchema,
  SubscriptionHistorySourceQuerySchema,
  SubscriptionHistoryActorTypeQuerySchema,
  SubscriptionHistoryReasonQuerySchema,
  CollectionModeQuerySchema,
  ScheduledChangeActionQuerySchema,
  SubscriptionStatusQuerySchema,
  SubscriptionIncludeEnumSchema,
  SubscriptionUpdateSchema,
  SubscriptionCancelSchema,
  SubscriptionPauseSchema,
  SubscriptionResumeSchema,
  SubscriptionChargeSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions/:subscription_id/history',
    sValidator('param', z.object({ subscription_id: SubscriptionIdSchema })),
    sValidator(
      'query',
      z.object({
        action: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionHistoryActionQuerySchema),
          )
          .exactOptional(),
        source: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionHistorySourceQuerySchema),
          )
          .exactOptional(),
        actor_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionHistoryActorTypeQuerySchema),
          )
          .exactOptional(),
        actor_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        reason: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionHistoryReasonQuerySchema),
          )
          .exactOptional(),
        occurred_at: z.string().exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        address_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        collection_mode: CollectionModeQuerySchema.exactOptional(),
        customer_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        price_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scheduled_change_action: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ScheduledChangeActionQuerySchema),
          )
          .exactOptional(),
        next_billed_at: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionStatusQuerySchema),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubscriptionIncludeEnumSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/cancel',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator('json', SubscriptionCancelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/pause',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator('json', SubscriptionPauseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/resume',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator('json', SubscriptionResumeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/activate',
    sValidator('param', z.object({ subscription_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id/update-payment-method-transaction',
    sValidator('param', z.object({ subscription_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id/preview',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator('json', SubscriptionChargeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge/preview',
    sValidator('param', z.object({ subscription_id: z.string() })),
    sValidator('json', SubscriptionChargeSchema),
    (c) => { throw new Error('Not implemented') },
  )
