import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CurrencySchema, CountrySchema } from '../components'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/gross_revenue',
    sValidator(
      'query',
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'external_customer_id?': 'string',
        'billing_entity_code?': 'string',
        'months?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/invoice_collection',
    sValidator(
      'query',
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'billing_entity_code?': 'string',
        'months?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/invoiced_usage',
    sValidator(
      'query',
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'billing_entity_code?': 'string',
        'months?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/mrr',
    sValidator(
      'query',
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'billing_entity_code?': 'string',
        'months?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/overdue_balance',
    sValidator(
      'query',
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'external_customer_id?': 'string',
        'billing_entity_code?': 'string',
        'months?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/usage',
    sValidator(
      'query',
      type({
        'time_granularity?': "'daily' | 'weekly' | 'monthly'",
        'currency?': type(CurrencySchema).and('unknown'),
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'customer_type?': "'individual' | 'company'",
        'external_customer_id?': 'string',
        'customer_country?': type(CountrySchema).and('unknown'),
        'external_subscription_id?': 'string',
        'is_billable_metric_recurring?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'plan_code?': 'string',
        'billable_metric_code?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
