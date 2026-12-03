import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  EntitlementUpdateInputSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterUpdateInputSchema,
  SubscriptionCreateInputSchema,
  SubscriptionUpdateInputSchema,
  LifetimeUsageInputSchema,
  AlertCreateInputSchema,
  AlertBatchCreateInputSchema,
  AlertUpdateInputSchema,
  SubscriptionChargeOverrideSchema,
  SubscriptionFixedChargeOverrideSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': 'string',
        'external_customer_id?': 'string',
        'external_id?': 'string',
        'plan_code?': 'string',
        'overridden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'active' | 'canceled' | 'incomplete' | 'pending' | 'terminated'").array(),
        ),
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/subscriptions', sValidator('json', SubscriptionCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/subscriptions/:external_id',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({ 'status?': "'active' | 'terminated' | 'pending' | 'canceled' | 'incomplete'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id',
    sValidator('param', type({ external_id: 'string' })),
    sValidator('query', type({ 'status?': "'active' | 'pending'" })),
    sValidator('json', SubscriptionUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({
        'status?': 'string',
        'on_termination_credit_note?': "'credit' | 'refund' | 'offset' | 'skip'",
        'on_termination_invoice?': "'generate' | 'skip'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/lifetime_usage',
    sValidator('param', type({ external_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/lifetime_usage',
    sValidator('param', type({ external_id: 'string' })),
    sValidator('json', LifetimeUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/alerts',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    sValidator('json', type(AlertCreateInputSchema).or(AlertBatchCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts/:code',
    sValidator('param', type({ external_id: 'string', code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/alerts/:code',
    sValidator('param', type({ external_id: 'string', code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    sValidator('json', AlertUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts/:code',
    sValidator('param', type({ external_id: 'string', code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/entitlements',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:external_id/entitlements',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    sValidator('json', EntitlementUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code',
    sValidator('param', type({ external_id: 'string', feature_code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code/privileges/:privilege_code',
    sValidator(
      'param',
      type({ external_id: 'string', feature_code: 'string', privilege_code: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code',
    sValidator('param', type({ external_id: 'string', charge_code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code',
    sValidator('param', type({ external_id: 'string', charge_code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    sValidator('json', SubscriptionChargeOverrideSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    sValidator('param', type({ external_id: 'string', charge_code: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    sValidator('param', type({ external_id: 'string', charge_code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    sValidator('json', ChargeFilterCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      type({ external_id: 'string', charge_code: 'string', filter_id: 'string.uuid' }),
    ),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      type({ external_id: 'string', charge_code: 'string', filter_id: 'string.uuid' }),
    ),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    sValidator('json', ChargeFilterUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      type({ external_id: 'string', charge_code: 'string', filter_id: 'string.uuid' }),
    ),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    sValidator('param', type({ external_id: 'string', fixed_charge_code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    sValidator('param', type({ external_id: 'string', fixed_charge_code: 'string' })),
    sValidator(
      'query',
      type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      }),
    ),
    sValidator('json', SubscriptionFixedChargeOverrideSchema),
    (c) => { throw new Error('Not implemented') },
  )
