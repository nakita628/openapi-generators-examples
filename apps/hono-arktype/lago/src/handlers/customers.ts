import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CurrencySchema,
  CountrySchema,
  CustomerCreateInputSchema,
  CustomerWalletCreateInputSchema,
  WalletUpdateInputSchema,
  WalletMetadataResponseSchema,
  WalletAlertCreateInputSchema,
  WalletAlertBatchCreateInputSchema,
  WalletAlertUpdateInputSchema,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers',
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
        'external_id?': 'string',
        'account_type[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'customer' | 'partner'").array(),
        ),
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search_term?': 'string',
        'countries[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CountrySchema).array(),
        ),
        'states[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'zipcodes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'currencies[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CurrencySchema).array(),
        ),
        'has_tax_identification_number?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'metadata[key]?': 'string',
        'customer_type?': "'company' | 'individual'",
        'has_customer_type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', sValidator('json', CustomerCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:external_customer_id',
    sValidator('param', type({ external_customer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id',
    sValidator('param', type({ external_customer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/applied_coupons',
    sValidator('param', type({ external_customer_id: 'string' })),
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
        'status?': "'active' | 'terminated'",
        'coupon_code[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/applied_coupons/:applied_coupon_id',
    sValidator('param', type({ external_customer_id: 'string', applied_coupon_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/credit_notes',
    sValidator('param', type({ external_customer_id: 'string' })),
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
        'issuing_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'issuing_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'search_term?': 'string',
        'currency?': 'string',
        'reason?':
          "'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'duplicated_charge' | 'other'",
        'credit_status?': "'available' | 'consumed' | 'voided'",
        'refund_status?': "'pending' | 'succeeded' | 'failed'",
        'invoice_number?': 'string',
        'purchase_order_number?': 'string',
        'amount_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'types[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'credit' | 'refund' | 'offset'").array(),
        ),
        'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/invoices',
    sValidator('param', type({ external_customer_id: 'string' })),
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
        'amount_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'issuing_date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'issuing_date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'status?': "'draft' | 'finalized' | 'failed' | 'pending' | 'voided'",
        'statuses[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'draft' | 'finalized' | 'failed' | 'pending' | 'voided'").array(),
        ),
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'payment_statuses[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'failed' | 'succeeded'").array(),
        ),
        'payment_overdue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_term?': 'string',
        'payment_dispute_lost?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'invoice_type?':
          "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
        'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'currency?': 'string',
        'partially_paid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'settlements[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'payment' | 'credit_note'").array(),
        ),
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata[key]?': 'string',
        'purchase_order_number?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payments',
    sValidator('param', type({ external_customer_id: 'string' })),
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
        'invoice_id?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payment_requests',
    sValidator('param', type({ external_customer_id: 'string' })),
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
        'payment_status?': "'pending' | 'failed' | 'succeeded'",
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/portal_url',
    sValidator('param', type({ external_customer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/subscriptions',
    sValidator('param', type({ external_customer_id: 'string' })),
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
        'external_id?': 'string',
        'plan_code?': 'string',
        'overridden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'canceled' | 'terminated' | 'active' | 'incomplete'").array(),
        ),
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets',
    sValidator('param', type({ external_customer_id: 'string' })),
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
        'billing_entity_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets',
    sValidator('param', type({ external_customer_id: 'string' })),
    sValidator('json', CustomerWalletCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:code',
    sValidator('param', type({ external_customer_id: 'string', code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/wallets/:code',
    sValidator('param', type({ external_customer_id: 'string', code: 'string' })),
    sValidator('json', WalletUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:code',
    sValidator('param', type({ external_customer_id: 'string', code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator('param', type({ external_customer_id: 'string', wallet_code: 'string' })),
    sValidator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator('param', type({ external_customer_id: 'string', wallet_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator('param', type({ external_customer_id: 'string', wallet_code: 'string' })),
    sValidator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata/:key',
    sValidator(
      'param',
      type({ external_customer_id: 'string', wallet_code: 'string', key: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator('param', type({ external_customer_id: 'string', wallet_code: 'string' })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator('param', type({ external_customer_id: 'string', wallet_code: 'string' })),
    sValidator('json', type(WalletAlertCreateInputSchema).or(WalletAlertBatchCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator('param', type({ external_customer_id: 'string', wallet_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      type({ external_customer_id: 'string', wallet_code: 'string', code: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      type({ external_customer_id: 'string', wallet_code: 'string', code: 'string' }),
    ),
    sValidator('json', WalletAlertUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      type({ external_customer_id: 'string', wallet_code: 'string', code: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/current_usage',
    sValidator('param', type({ external_customer_id: 'string' })),
    sValidator(
      'query',
      type({
        external_subscription_id: 'string',
        'apply_taxes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'charge_id?': 'string.uuid',
        'charge_code?': 'string',
        'billable_metric_code?': 'string',
        'group?': type({ '[string]': 'string' }),
        'filter_by_charge_id?': 'string.uuid',
        'filter_by_charge_code?': 'string',
        'filter_by_group?': type({ '[string]': 'string' }),
        'full_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_by_presentation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/projected_usage',
    sValidator('param', type({ external_customer_id: 'string' })),
    sValidator(
      'query',
      type({
        external_subscription_id: 'string',
        'apply_taxes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'charge_id?': 'string.uuid',
        'charge_code?': 'string',
        'billable_metric_code?': 'string',
        'group?': type({ '[string]': 'string' }),
        'filter_by_presentation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/past_usage',
    sValidator('param', type({ external_customer_id: 'string' })),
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
        external_subscription_id: 'string',
        'billable_metric_code?': 'string',
        'periods_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/attributed_usage',
    sValidator('param', type({ external_customer_id: 'string' })),
    sValidator(
      'query',
      type({
        external_subscription_id: 'string',
        group_by: 'string',
        'filters?': type({
          '[string]': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'from_datetime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_datetime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'charge_codes[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'split_charge_code?': 'string',
        'split_filters_offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 20000'),
        'search_term?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'basis?': "'units' | 'amount'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/checkout_url',
    sValidator('param', type({ external_customer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payment_methods',
    sValidator('param', type({ external_customer_id: 'string' })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/payment_methods/:lago_id/set_as_default',
    sValidator('param', type({ lago_id: 'string.uuid', external_customer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/payment_methods/:lago_id',
    sValidator('param', type({ lago_id: 'string.uuid', external_customer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
