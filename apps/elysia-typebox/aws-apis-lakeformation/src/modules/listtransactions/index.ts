import { Elysia } from 'elysia'
import {
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListTransactionsResponseSchema,
  OperationTimeoutExceptionSchema,
  TimestampSchema,
  TokenStringSchema,
  TransactionDescriptionSchema,
  TransactionDescriptionListSchema,
  TransactionIdStringSchema,
  TransactionStatusSchema,
} from '../../components/schemas'
import { ListtransactionsModel } from './model'

export const listtransactions = new Elysia()
  .model({
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListTransactionsResponse: ListTransactionsResponseSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    Timestamp: TimestampSchema,
    TokenString: TokenStringSchema,
    TransactionDescription: TransactionDescriptionSchema,
    TransactionDescriptionList: TransactionDescriptionListSchema,
    TransactionIdString: TransactionIdStringSchema,
    TransactionStatus: TransactionStatusSchema,
  })
  .post('/ListTransactions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListtransactionsModel.ListTransactionsQuery,
    headers: ListtransactionsModel.ListTransactionsHeaders,
    body: ListtransactionsModel.ListTransactionsBody,
    response: {
      200: 'ListTransactionsResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns metadata about transactions and their status. To prevent the response from growing indefinitely, only uncommitted transactions and those available for time-travel queries are returned.</p> <p>This operation can help you identify uncommitted transactions or to get information about transactions.</p>',
      operationId: 'ListTransactions',
    },
  })
