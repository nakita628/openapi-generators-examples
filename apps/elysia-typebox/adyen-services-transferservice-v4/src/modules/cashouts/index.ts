import { Elysia } from 'elysia'
import {
  AmountSchema,
  CashOutSchema,
  CashOutInfoSchema,
  CashOutInfoCounterpartySchema,
  CashOutTransferSchema,
  DefaultErrorResponseEntitySchema,
  FeeSchema,
  InvalidFieldSchema,
} from '../../components/schemas'
import { CashoutsModel } from './model'

export const cashouts = new Elysia()
  .model({
    Amount: AmountSchema,
    CashOut: CashOutSchema,
    CashOutInfo: CashOutInfoSchema,
    CashOutInfoCounterparty: CashOutInfoCounterpartySchema,
    CashOutTransfer: CashOutTransferSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    Fee: FeeSchema,
    InvalidField: InvalidFieldSchema,
  })
  .post('/cashouts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CashOutInfo',
    response: {
      200: 'CashOut',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      429: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['CashOut'],
      summary: 'Initiate a cashout',
      description:
        'Initiates a [cashout](https://docs.adyen.com/platforms/cash-out-instantly) request.',
      operationId: 'post-cashouts',
    },
  })
