import { Elysia } from 'elysia'
import {
  DescribeTransactionResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  TimestampSchema,
  TransactionDescriptionSchema,
  TransactionIdStringSchema,
  TransactionStatusSchema,
} from '../../components/schemas'
import { DescribetransactionModel } from './model'

export const describetransaction = new Elysia()
  .model({
    DescribeTransactionResponse: DescribeTransactionResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    Timestamp: TimestampSchema,
    TransactionDescription: TransactionDescriptionSchema,
    TransactionIdString: TransactionIdStringSchema,
    TransactionStatus: TransactionStatusSchema,
  })
  .post('/DescribeTransaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribetransactionModel.DescribeTransactionHeaders,
    body: DescribetransactionModel.DescribeTransactionBody,
    response: {
      200: 'DescribeTransactionResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Returns the details of a single transaction.',
      operationId: 'DescribeTransaction',
    },
  })
