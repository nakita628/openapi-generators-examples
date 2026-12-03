import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ subscription_id: SubscriptionIdSchema })),
    sValidator(
      'query',
      type({
        'action?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubscriptionHistoryActionQuerySchema).array(),
        ),
        'source?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubscriptionHistorySourceQuerySchema).array(),
        ),
        'actor_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubscriptionHistoryActorTypeQuerySchema).array(),
        ),
        'actor_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'reason?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubscriptionHistoryReasonQuerySchema).array(),
        ),
        'occurred_at?': 'string',
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'order_by?': 'string',
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'address_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'collection_mode?': CollectionModeQuerySchema,
        'customer_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'order_by?': 'string',
        'price_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'scheduled_change_action?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ScheduledChangeActionQuerySchema).array(),
        ),
        'next_billed_at?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubscriptionStatusQuerySchema).array(),
        ),
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubscriptionIncludeEnumSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/cancel',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator('json', SubscriptionCancelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/pause',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator('json', SubscriptionPauseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/resume',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator('json', SubscriptionResumeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/activate',
    sValidator('param', type({ subscription_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscription_id/update-payment-method-transaction',
    sValidator('param', type({ subscription_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscription_id/preview',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator('json', SubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator('json', SubscriptionChargeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscription_id/charge/preview',
    sValidator('param', type({ subscription_id: 'string' })),
    sValidator('json', SubscriptionChargeSchema),
    (c) => { throw new Error('Not implemented') },
  )
