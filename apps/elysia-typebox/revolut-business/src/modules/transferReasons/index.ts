import { Elysia } from 'elysia'
import {
  CountryCodeSchema,
  CurrencySchema,
  ErrorSchema,
  TransferReasonSchema,
  TransferReasonsSchema,
} from '../../components/schemas'
import { TransferReasonsModel } from './model'

export const transferReasons = new Elysia()
  .model({
    CountryCode: CountryCodeSchema,
    Currency: CurrencySchema,
    Error: ErrorSchema,
    TransferReason: TransferReasonSchema,
    TransferReasons: TransferReasonsSchema,
  })
  .get('/transfer-reasons', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TransferReasonsModel.getTransferReasonsHeaders,
    response: { 200: 'TransferReasons', default: 'Error' },
    detail: {
      tags: ['Transfers', 'Payout links'],
      summary: 'Get transfer reasons',
      description:
        'In order to initiate a transfer in certain currencies and countries, you must provide a transfer reason. \nWith this endpoint you can retrieve all transfer reasons available to your business account per country and currency.\n\nAfter you retrieve the results, use the appropriate reason code in the `transfer_reason_code` field when [making a transfer to a counterparty](https://developer.revolut.com/docs/api/business#create-payment) or [creating a payout link](https://developer.revolut.com/docs/api/business#create-payout-link).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Transfer reasons | Read | `transfer-reasons:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getTransferReasons',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
