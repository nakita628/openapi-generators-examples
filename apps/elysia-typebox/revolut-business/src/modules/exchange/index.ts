import { Elysia } from 'elysia'
import {
  CurrencySchema,
  ErrorSchema,
  ExchangePartFromSchema,
  ExchangePartToSchema,
  ExchangeReasonCodeSchema,
  ExchangeRequestSchema,
  ExchangeResponseSchema,
  TransactionStateSchema,
} from '../../components/schemas'
import { ExchangeModel } from './model'

export const exchange = new Elysia()
  .model({
    Currency: CurrencySchema,
    Error: ErrorSchema,
    ExchangePartFrom: ExchangePartFromSchema,
    ExchangePartTo: ExchangePartToSchema,
    ExchangeReasonCode: ExchangeReasonCodeSchema,
    ExchangeRequest: ExchangeRequestSchema,
    ExchangeResponse: ExchangeResponseSchema,
    TransactionState: TransactionStateSchema,
  })
  .post('/exchange', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExchangeModel.exchangeMoneyHeaders,
    body: 'ExchangeRequest',
    response: { 200: 'ExchangeResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Foreign exchange'],
      summary: 'Exchange money',
      description:
        'Exchange money using one of these methods: \n\n- **Sell currency**: You know the amount of currency to sell. \n  For example, you want to exchange 135.5 USD to some EUR. \n\n  Specify the amount in the `from` object.\n- **Buy currency**: You know the amount of currency to buy. \n  For example, you want to exchange some USD to 200 EUR. \n\n  Specify the amount in the `to` object.\n\n:::note\nYou must specify the `amount` field only once, either in the `from` object or in the `to` object.\n:::\n\nYou can check the [currencies supported in Production](https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre.\nSome of these currencies might not be available in Sandbox.\n\nFor more information, see the guides: [Exchange money](https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange | Write | `exchange:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'exchangeMoney',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
    },
  })
