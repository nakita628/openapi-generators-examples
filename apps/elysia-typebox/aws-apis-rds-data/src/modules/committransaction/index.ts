import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  CommitTransactionResponseSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  NotFoundExceptionSchema,
  ServiceUnavailableErrorSchema,
  StatementTimeoutExceptionSchema,
  TransactionStatusSchema,
} from '../../components/schemas'
import { CommittransactionModel } from './model'

export const committransaction = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    CommitTransactionResponse: CommitTransactionResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceUnavailableError: ServiceUnavailableErrorSchema,
    StatementTimeoutException: StatementTimeoutExceptionSchema,
    TransactionStatus: TransactionStatusSchema,
  })
  .post('/CommitTransaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CommittransactionModel.CommitTransactionHeaders,
    body: CommittransactionModel.CommitTransactionBody,
    response: {
      200: 'CommitTransactionResponse',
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
        'Ends a SQL transaction started with the <code>BeginTransaction</code> operation and commits the changes.',
      operationId: 'CommitTransaction',
    },
  })
