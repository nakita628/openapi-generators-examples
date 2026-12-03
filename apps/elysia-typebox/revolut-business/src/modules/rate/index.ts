import { Elysia } from 'elysia'
import {
  AmountWithCurrencySchema,
  CurrencySchema,
  ErrorSchema,
  ExchangeRateResponseSchema,
  FeeSchema,
} from '../../components/schemas'
import { RateModel } from './model'

export const rate = new Elysia()
  .model({
    AmountWithCurrency: AmountWithCurrencySchema,
    Currency: CurrencySchema,
    Error: ErrorSchema,
    ExchangeRateResponse: ExchangeRateResponseSchema,
    Fee: FeeSchema,
  })
  .get('/rate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RateModel.getRateQuery,
    headers: RateModel.getRateHeaders,
    response: { 200: 'ExchangeRateResponse', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Foreign exchange'],
      summary: 'Get an exchange rate',
      description:
        'Get the sell exchange rate between two currencies.\n\nYou can check the [currencies supported in Production](https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre.\nSome of these currencies might not be available in Sandbox.\n\nFor more information, see the guides: [Exchange money](https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange | Read | `exchange:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getRate',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
