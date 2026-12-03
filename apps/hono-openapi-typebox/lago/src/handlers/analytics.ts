import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CurrencySchema,
  GrossRevenuesSchema,
  InvoiceCollectionsSchema,
  InvoicedUsagesSchema,
  MrrsSchema,
  OverdueBalancesSchema,
  CountrySchema,
  UsagesSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const analyticsHandler = new Hono()
  .get(
    '/analytics/gross_revenue',
    describeRoute({
      tags: ['analytics'],
      summary: 'List gross revenue',
      description:
        'Gross revenue is the monthly sum of the totals of `finalized` invoices and of the amounts of the fees paid in advance that are not attached to an invoice. Invoice totals include taxes, are net of coupons, and are reduced by the amounts refunded through credit notes. Self-billed invoices and invoices with a lost payment dispute are excluded. Only months with revenue are returned, from the oldest to the most recent.',
      operationId: 'findAllGrossRevenues',
      responses: {
        '200': {
          description: 'Gross revenue',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrossRevenuesSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currency: Type.Optional(
            Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })]),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/invoice_collection',
    describeRoute({
      tags: ['analytics'],
      summary: 'List of finalized invoices',
      description:
        'Represents a monthly aggregation, detailing both the total count and the cumulative amount of invoices that have been marked as `finalized`. This report sorts invoices categorically based on their `payment_status`. Self-billed invoices and invoices with a lost payment dispute are excluded. Every month is returned, including the months without a finalized invoice, from the oldest to the most recent, and within a month by payment status and currency.\nThis is a premium feature.',
      operationId: 'findAllInvoiceCollections',
      responses: {
        '200': {
          description: 'Finalized invoice collection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceCollectionsSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currency: Type.Optional(
            Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })]),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/invoiced_usage',
    describeRoute({
      tags: ['analytics'],
      summary: 'List usage revenue',
      description:
        'Reports the monthly revenue generated by usage-based fees, broken down by billable metric. It only counts usage that has already been invoiced, so the usage of the current billing period is not included. Amounts exclude taxes and are net of coupons. Fees on self-billed invoices and on invoices with a lost payment dispute are left out. Only months with invoiced usage are returned, from the most recent to the oldest, and within a month by decreasing amount. This is a premium feature.',
      operationId: 'findAllInvoicedUsages',
      responses: {
        '200': {
          description: 'Invoiced usage',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoicedUsagesSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currency: Type.Optional(
            Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })]),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/mrr',
    describeRoute({
      tags: ['analytics'],
      summary: 'List MRR',
      description:
        'Quantifies the revenue generated from `subscription` fees on a monthly basis. This figure is calculated post-application of applicable taxes and deduction of any applicable discounts. The method of calculation varies based on the subscription billing cycle:\n\n- Revenue from `monthly` subscription invoices is included in the MRR for the month in which the invoice is issued.\n- Revenue from `quarterly` subscription invoices is distributed evenly over three months. This distribution applies to fees paid in advance (allocated to the next remaining months depending on calendar or anniversary billing) as well as to fees paid in arrears (allocated to the preceding months depending on calendar or anniversary billing).\n- Revenue from `yearly` subscription invoices is distributed evenly over twelve months. This allocation is applicable for fees paid in advance (spread over the next remaining months depending on calendar or anniversary billing) and for fees paid in arrears (spread over the previous months depending on calendar or anniversary billing).\n- Revenue from `semiannual` subscription invoices is distributed evenly over six months. This allocation is applicable for fees paid in advance (spread over the next remaining months depending on calendar or anniversary billing) and for fees paid in arrears (spread over the previous months depending on calendar or anniversary billing).\n- Revenue from `weekly` subscription invoices, the total revenue from all invoices issued within a month is summed up. This total is then divided by the number of invoices issued during that month, and the result is multiplied by 4.33, representing the average number of weeks in a month.\n\nEvery month is returned, including the months without a subscription fee, from the oldest to the most recent. This is a premium feature.',
      operationId: 'findAllMrrs',
      responses: {
        '200': {
          description: 'MRR',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MrrsSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currency: Type.Optional(
            Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })]),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/overdue_balance',
    describeRoute({
      tags: ['analytics'],
      summary: 'List overdue balance',
      description:
        'Overdue balance is the amount still due on invoices that are past their payment due date. Each entry covers one month of payment due dates and sums the invoice totals minus the amounts already paid and minus the credits applied by finalized credit notes. Self-billed invoices are excluded. Only months with an overdue amount are returned, from the oldest to the most recent.',
      operationId: 'findAllOverdueBalances',
      responses: {
        '200': {
          description: 'Overdue balance',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OverdueBalancesSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currency: Type.Optional(
            Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })]),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/usage',
    describeRoute({
      tags: ['analytics'],
      summary: 'List usage',
      description:
        'Returns the usage billed by each billable metric, aggregated over the requested period and time granularity.\nThis is a premium feature. On a non-premium license the response always covers the last 30 days with a daily granularity, and only the `billable_metric_code` filter is applied.',
      operationId: 'findAllUsages',
      responses: {
        '200': {
          description: 'Usage',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UsagesSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time_granularity: Type.Optional(
            Type.Union([Type.Literal('daily'), Type.Literal('weekly'), Type.Literal('monthly')], {
              examples: ['monthly'],
              default: 'daily',
            }),
          ),
          currency: Type.Optional(
            Type.Intersect([CurrencySchema, Type.Any({ examples: ['USD'] })]),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
