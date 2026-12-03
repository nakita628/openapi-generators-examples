import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  BeginTransactionResponseSchema,
  ForbiddenExceptionSchema,
  IdSchema,
  InternalServerErrorExceptionSchema,
  ServiceUnavailableErrorSchema,
  StatementTimeoutExceptionSchema,
} from '../../components/schemas'
import { BegintransactionModel } from './model'

export const begintransaction = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    BeginTransactionResponse: BeginTransactionResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    Id: IdSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ServiceUnavailableError: ServiceUnavailableErrorSchema,
    StatementTimeoutException: StatementTimeoutExceptionSchema,
  })
  .post('/BeginTransaction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BegintransactionModel.BeginTransactionHeaders,
    body: BegintransactionModel.BeginTransactionBody,
    response: {
      200: 'BeginTransactionResponse',
      480: 'AccessDeniedException',
      481: 'BadRequestException',
      482: 'StatementTimeoutException',
      483: 'InternalServerErrorException',
      484: 'ForbiddenException',
      485: 'ServiceUnavailableError',
    },
    detail: {
      tags: [],
      description:
        "<p>Starts a SQL transaction.</p> <note> <p>A transaction can run for a maximum of 24 hours. A transaction is terminated and rolled back automatically after 24 hours.</p> <p>A transaction times out if no calls use its transaction ID in three minutes. If a transaction times out before it's committed, it's rolled back automatically.</p> <p>DDL statements inside a transaction cause an implicit commit. We recommend that you run each DDL statement in a separate <code>ExecuteStatement</code> call with <code>continueAfterTimeout</code> enabled.</p> </note>",
      operationId: 'BeginTransaction',
    },
  })
