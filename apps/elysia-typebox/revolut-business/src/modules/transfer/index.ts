import { Elysia } from 'elysia'
import {
  CurrencySchema,
  ErrorSchema,
  TransactionStateSchema,
  TransferRequestSchema,
  TransferResponseSchema,
} from '../../components/schemas'
import { TransferModel } from './model'

export const transfer = new Elysia()
  .model({
    Currency: CurrencySchema,
    Error: ErrorSchema,
    TransactionState: TransactionStateSchema,
    TransferRequest: TransferRequestSchema,
    TransferResponse: TransferResponseSchema,
  })
  .post('/transfer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TransferModel.createTransferHeaders,
    body: 'TransferRequest',
    response: { 200: 'TransferResponse', default: 'Error' },
    detail: {
      tags: ['Transfers'],
      summary: 'Move money between your accounts',
      description:
        'Move money between the Revolut accounts of the business in the same currency.\n\nThe resulting transaction has the type `transfer`.\n\nFor more information, see the guides: [Send money](https://developer.revolut.com/docs/guides/manage-accounts/transfers/send-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Transfers | Write | `transfers:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'createTransfer',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
    },
  })
