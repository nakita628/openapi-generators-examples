import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CurrencySchema, ErrorSchema, ExchangeRateResponseSchema } from '../components'

export const rateHandler = new Hono().get(
  '/rate',
  describeRoute({
    summary: 'Get an exchange rate',
    operationId: 'getRate',
    description:
      'Get the sell exchange rate between two currencies.\n\nYou can check the [currencies supported in Production](https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre.\nSome of these currencies might not be available in Sandbox.\n\nFor more information, see the guides: [Exchange money](https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange | Read | `exchange:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    tags: ['Foreign exchange'],
    responses: {
      '200': {
        description: 'The exchange rate information',
        content: {
          'application/json': {
            schema: resolver(ExchangeRateResponseSchema),
            example: {
              from: { amount: 1, currency: 'EUR' },
              to: { amount: 1, currency: 'USD' },
              rate: 1.0044090351,
              fee: { amount: 0, currency: 'EUR' },
              rate_date: '2022-08-31T17:30:34Z',
            },
          },
        },
      },
      '404': {
        description: 'Not found\n\nReturned, for example, when the exchange rate is unknown',
        content: {
          'application/json': {
            schema: resolver(ErrorSchema),
            example: { message: 'Exchange rate unknown', code: 3472 },
          },
        },
      },
      default: {
        description: 'Unexpected error',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    type({
      from: CurrencySchema,
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      to: CurrencySchema,
    }),
  ),
  validator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
