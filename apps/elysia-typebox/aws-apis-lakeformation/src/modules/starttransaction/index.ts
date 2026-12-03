import { Elysia } from 'elysia'
import {
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  StartTransactionResponseSchema,
  TransactionIdStringSchema,
} from '../../components/schemas'
import { StarttransactionModel } from './model'

export const starttransaction = new Elysia()
  .model({
    InternalServiceException: InternalServiceExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    StartTransactionResponse: StartTransactionResponseSchema,
    TransactionIdString: TransactionIdStringSchema,
  })
  .post('/StartTransaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StarttransactionModel.StartTransactionHeaders,
    body: StarttransactionModel.StartTransactionBody,
    response: {
      200: 'StartTransactionResponse',
      480: 'InternalServiceException',
      481: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        'Starts a new transaction and returns its transaction ID. Transaction IDs are opaque objects that you can use to identify a transaction.',
      operationId: 'StartTransaction',
    },
  })
