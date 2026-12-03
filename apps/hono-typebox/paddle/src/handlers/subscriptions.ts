import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ subscription_id: SubscriptionIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        action: Type.Optional(Type.Array(SubscriptionHistoryActionQuerySchema)),
        source: Type.Optional(Type.Array(SubscriptionHistorySourceQuerySchema)),
        actor_type: Type.Optional(Type.Array(SubscriptionHistoryActorTypeQuerySchema)),
        actor_id: Type.Optional(Type.Array(Type.String())),
        reason: Type.Optional(Type.Array(SubscriptionHistoryReasonQuerySchema)),
        occurred_at: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        address_id: Type.Optional(Type.Array(Type.String())),
        collection_mode: Type.Optional(CollectionModeQuerySchema),
        customer_id: Type.Optional(Type.Array(Type.String())),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        price_id: Type.Optional(Type.Array(Type.String())),
        scheduled_change_action: Type.Optional(Type.Array(ScheduledChangeActionQuerySchema)),
        next_billed_at: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        status: Type.Optional(Type.Array(SubscriptionStatusQuerySchema)),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(SubscriptionIncludeEnumSchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/cancel',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator('json', SubscriptionCancelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/pause',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator('json', SubscriptionPauseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/resume',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator('json', SubscriptionResumeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/activate',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id/update-payment-method-transaction',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id/preview',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator('json', SubscriptionChargeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge/preview',
    tbValidator('param', Type.Object({ subscription_id: Type.String() })),
    tbValidator('json', SubscriptionChargeSchema),
    (c) => { throw new Error('Not implemented') },
  )
