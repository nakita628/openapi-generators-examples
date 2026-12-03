import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CountrySchema,
  CurrencySchema,
  GrossRevenuesSchema,
  InvoiceCollectionsSchema,
  InvoicedUsagesSchema,
  MrrsSchema,
  OverdueBalancesSchema,
  UsagesSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsGrossRevenue: t.procedure
    .input(
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'external_customer_id?': 'string',
        'billing_entity_code?': 'string',
        'months?': 'number.integer',
      }),
    )
    .output(GrossRevenuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsInvoiceCollection: t.procedure
    .input(
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'billing_entity_code?': 'string',
        'months?': 'number.integer',
      }),
    )
    .output(InvoiceCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsInvoicedUsage: t.procedure
    .input(
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'billing_entity_code?': 'string',
        'months?': 'number.integer',
      }),
    )
    .output(InvoicedUsagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsMrr: t.procedure
    .input(
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'billing_entity_code?': 'string',
        'months?': 'number.integer',
      }),
    )
    .output(MrrsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsOverdueBalance: t.procedure
    .input(
      type({
        'currency?': type(CurrencySchema).and('unknown'),
        'external_customer_id?': 'string',
        'billing_entity_code?': 'string',
        'months?': 'number.integer',
      }),
    )
    .output(OverdueBalancesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsUsage: t.procedure
    .input(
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
        'is_billable_metric_recurring?': 'boolean',
        'plan_code?': 'string',
        'billable_metric_code?': 'string',
      }),
    )
    .output(UsagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
