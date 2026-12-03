import { Elysia } from 'elysia'
import {
  AmountSchema,
  BalanceTransferRequestSchema,
  BalanceTransferResponseSchema,
  BalanceTransferTypeSchema,
  DefaultErrorResponseEntitySchema,
  InvalidFieldSchema,
} from '../../components/schemas'
import { BalancetransfersModel } from './model'

export const balancetransfers = new Elysia()
  .model({
    Amount: AmountSchema,
    BalanceTransferRequest: BalanceTransferRequestSchema,
    BalanceTransferResponse: BalanceTransferResponseSchema,
    BalanceTransferType: BalanceTransferTypeSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    InvalidField: InvalidFieldSchema,
  })
  .post('/balanceTransfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BalanceTransferRequest',
    response: {
      200: 'BalanceTransferResponse',
      401: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Balance transfers'],
      summary: 'Performs a balance transfer',
      description:
        'Performs a balance transfer between merchant accounts. The following conditions must be met before you can successfully transfer balances:\n* The source and destination merchant accounts must be under the same company account and legal entity.\n* The source merchant account must have sufficient funds.\n* The source and destination merchant accounts must have at least one common processing currency.\\n\\n\nWhen sending multiple API requests with the same source and destination merchant accounts, send the requests sequentially and *not* in parallel. Some requests may not be processed if the requests are sent in parallel.\n',
      operationId: 'post-balanceTransfers',
    },
  })
