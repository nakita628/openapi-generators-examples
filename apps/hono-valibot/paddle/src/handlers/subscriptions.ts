import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ subscription_id: SubscriptionIdSchema })),
    sValidator(
      'query',
      v.object({
        action: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubscriptionHistoryActionQuerySchema),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubscriptionHistorySourceQuerySchema),
          ),
        ),
        actor_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubscriptionHistoryActorTypeQuerySchema),
          ),
        ),
        actor_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubscriptionHistoryReasonQuerySchema),
          ),
        ),
        occurred_at: v.optional(v.string()),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions',
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        address_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        collection_mode: v.optional(CollectionModeQuerySchema),
        customer_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        price_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        scheduled_change_action: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ScheduledChangeActionQuerySchema),
          ),
        ),
        next_billed_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubscriptionStatusQuerySchema),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubscriptionIncludeEnumSchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/cancel',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator('json', SubscriptionCancelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/pause',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator('json', SubscriptionPauseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/resume',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator('json', SubscriptionResumeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/activate',
    sValidator('param', v.object({ subscription_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id/update-payment-method-transaction',
    sValidator('param', v.object({ subscription_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id/preview',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator('json', SubscriptionChargeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge/preview',
    sValidator('param', v.object({ subscription_id: v.string() })),
    sValidator('json', SubscriptionChargeSchema),
    (c) => { throw new Error('Not implemented') },
  )
