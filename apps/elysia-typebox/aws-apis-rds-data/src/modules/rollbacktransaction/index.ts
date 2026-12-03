import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  NotFoundExceptionSchema,
  RollbackTransactionResponseSchema,
  ServiceUnavailableErrorSchema,
  StatementTimeoutExceptionSchema,
  TransactionStatusSchema,
} from '../../components/schemas'
import { RollbacktransactionModel } from './model'

export const rollbacktransaction = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    RollbackTransactionResponse: RollbackTransactionResponseSchema,
    ServiceUnavailableError: ServiceUnavailableErrorSchema,
    StatementTimeoutException: StatementTimeoutExceptionSchema,
    TransactionStatus: TransactionStatusSchema,
  })
  .post('/RollbackTransaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RollbacktransactionModel.RollbackTransactionHeaders,
    body: RollbacktransactionModel.RollbackTransactionBody,
    response: {
      200: 'RollbackTransactionResponse',
      480: 'AccessDeniedException',
      481: 'BadRequestException',
      482: 'StatementTimeoutException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
      485: 'ServiceUnavailableError',
      486: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Performs a rollback of a transaction. Rolling back a transaction cancels its changes.',
      operationId: 'RollbackTransaction',
    },
  })
