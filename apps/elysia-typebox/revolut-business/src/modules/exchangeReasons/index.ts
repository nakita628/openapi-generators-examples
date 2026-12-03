import { Elysia } from 'elysia'
import { ErrorSchema, ExchangeReasonSchema, ExchangeReasonsSchema } from '../../components/schemas'
import { ExchangeReasonsModel } from './model'

export const exchangeReasons = new Elysia()
  .model({
    Error: ErrorSchema,
    ExchangeReason: ExchangeReasonSchema,
    ExchangeReasons: ExchangeReasonsSchema,
  })
  .get('/exchange-reasons', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ExchangeReasonsModel.getExchangeReasonsHeaders,
    response: { 200: 'ExchangeReasons', default: 'Error' },
    detail: {
      tags: ['Foreign exchange', 'Transfers'],
      summary: 'Get exchange reasons',
      description:
        'Depending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nWith this endpoint, you can retrieve all exchange reasons available to your business account.\n\nAfter you retrieve the results, use the appropriate reason code in the `exchange_reason_code` field when [exchanging money](https://developer.revolut.com/docs/api/business#exchange-money) or [making a payment](https://developer.revolut.com/docs/api/business#create-payment) that involves foreign currency exchange.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange reasons | Read | `exchange-reasons:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getExchangeReasons',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
