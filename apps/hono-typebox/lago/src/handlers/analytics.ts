import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CurrencySchema, CountrySchema } from '../components'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/gross_revenue',
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })])),
        external_customer_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        billing_entity_code: Type.Optional(Type.String({ examples: ['acme_corp'] })),
        months: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/invoice_collection',
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })])),
        billing_entity_code: Type.Optional(Type.String({ examples: ['acme_corp'] })),
        months: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/invoiced_usage',
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })])),
        billing_entity_code: Type.Optional(Type.String({ examples: ['acme_corp'] })),
        months: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/mrr',
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })])),
        billing_entity_code: Type.Optional(Type.String({ examples: ['acme_corp'] })),
        months: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/overdue_balance',
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })])),
        external_customer_id: Type.Optional(
          Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        ),
        billing_entity_code: Type.Optional(Type.String({ examples: ['acme_corp'] })),
        months: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/usage',
    tbValidator(
      'query',
      Type.Object({
        time_granularity: Type.Optional(
          Type.Union([Type.Literal('daily'), Type.Literal('weekly'), Type.Literal('monthly')], {
            examples: ['monthly'],
            default: 'daily',
          }),
        ),
        currency: Type.Optional(Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })])),
        from_date: Type.Optional(Type.String({ format: 'date', examples: ['2023-11-01'] })),
        to_date: Type.Optional(Type.String({ format: 'date', examples: ['2023-11-30'] })),
        customer_type: Type.Optional(
          Type.Union([Type.Literal('individual'), Type.Literal('company')], {
            examples: ['individual'],
          }),
        ),
        external_customer_id: Type.Optional(Type.String({ examples: ['ext-customer-123'] })),
        customer_country: Type.Optional(
          Type.Intersect([CountrySchema, Type.Any({ examples: ['US'] })]),
        ),
        external_subscription_id: Type.Optional(
          Type.String({ examples: ['ext-subscription-123'] }),
        ),
        is_billable_metric_recurring: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        plan_code: Type.Optional(Type.String({ examples: ['plan-code-123'] })),
        billable_metric_code: Type.Optional(Type.String({ examples: ['code1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
