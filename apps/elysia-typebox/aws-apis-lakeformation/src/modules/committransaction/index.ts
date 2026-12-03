import { Elysia } from 'elysia'
import {
  CommitTransactionResponseSchema,
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  TransactionCanceledExceptionSchema,
  TransactionStatusSchema,
} from '../../components/schemas'
import { CommittransactionModel } from './model'

export const committransaction = new Elysia()
  .model({
    CommitTransactionResponse: CommitTransactionResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TransactionCanceledException: TransactionCanceledExceptionSchema,
    TransactionStatus: TransactionStatusSchema,
  })
  .post('/CommitTransaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CommittransactionModel.CommitTransactionHeaders,
    body: CommittransactionModel.CommitTransactionBody,
    response: {
      200: 'CommitTransactionResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'TransactionCanceledException',
      485: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Attempts to commit the specified transaction. Returns an exception if the transaction was previously aborted. This API action is idempotent if called multiple times for the same transaction.',
      operationId: 'CommitTransaction',
    },
  })
