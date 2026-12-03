import { Elysia } from 'elysia'
import {
  CancelTransactionResponseSchema,
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  TransactionCommitInProgressExceptionSchema,
  TransactionCommittedExceptionSchema,
} from '../../components/schemas'
import { CanceltransactionModel } from './model'

export const canceltransaction = new Elysia()
  .model({
    CancelTransactionResponse: CancelTransactionResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TransactionCommitInProgressException: TransactionCommitInProgressExceptionSchema,
    TransactionCommittedException: TransactionCommittedExceptionSchema,
  })
  .post('/CancelTransaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CanceltransactionModel.CancelTransactionHeaders,
    body: CanceltransactionModel.CancelTransactionBody,
    response: {
      200: 'CancelTransactionResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'TransactionCommittedException',
      485: 'TransactionCommitInProgressException',
      486: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Attempts to cancel the specified transaction. Returns an exception if the transaction was previously committed.',
      operationId: 'CancelTransaction',
    },
  })
