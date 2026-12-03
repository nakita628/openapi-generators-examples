import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  ExtendTransactionResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  TransactionCanceledExceptionSchema,
  TransactionCommitInProgressExceptionSchema,
  TransactionCommittedExceptionSchema,
} from '../../components/schemas'
import { ExtendtransactionModel } from './model'

export const extendtransaction = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ExtendTransactionResponse: ExtendTransactionResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TransactionCanceledException: TransactionCanceledExceptionSchema,
    TransactionCommitInProgressException: TransactionCommitInProgressExceptionSchema,
    TransactionCommittedException: TransactionCommittedExceptionSchema,
  })
  .post('/ExtendTransaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExtendtransactionModel.ExtendTransactionHeaders,
    body: ExtendtransactionModel.ExtendTransactionBody,
    response: {
      200: 'ExtendTransactionResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'TransactionCommittedException',
      485: 'TransactionCanceledException',
      486: 'TransactionCommitInProgressException',
    },
    detail: {
      tags: [],
      description:
        '<p>Indicates to the service that the specified transaction is still active and should not be treated as idle and aborted.</p> <p>Write transactions that remain idle for a long period are automatically aborted unless explicitly extended.</p>',
      operationId: 'ExtendTransaction',
    },
  })
