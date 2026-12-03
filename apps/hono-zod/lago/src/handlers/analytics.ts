import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CurrencySchema, CountrySchema } from '../components'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/gross_revenue',
    sValidator(
      'query',
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/invoice_collection',
    sValidator(
      'query',
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/invoiced_usage',
    sValidator(
      'query',
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/mrr',
    sValidator(
      'query',
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/overdue_balance',
    sValidator(
      'query',
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/usage',
    sValidator(
      'query',
      z.object({
        time_granularity: z
          .enum(['daily', 'weekly', 'monthly'])
          .default('daily')
          .meta({ examples: ['monthly'] })
          .exactOptional(),
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2023-11-01'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2023-11-30'] })
          .exactOptional(),
        customer_type: z
          .enum(['individual', 'company'])
          .meta({ examples: ['individual'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['ext-customer-123'] })
          .exactOptional(),
        customer_country: z
          .intersection(CountrySchema, z.any().meta({ examples: ['US'] }))
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['ext-subscription-123'] })
          .exactOptional(),
        is_billable_metric_recurring: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        plan_code: z
          .string()
          .meta({ examples: ['plan-code-123'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['code1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
