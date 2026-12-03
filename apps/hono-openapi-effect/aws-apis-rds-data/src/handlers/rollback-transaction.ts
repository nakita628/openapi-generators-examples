import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  StatementTimeoutExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  ServiceUnavailableErrorSchema,
  NotFoundExceptionSchema,
  RollbackTransactionResponseSchema,
} from '../components'

export const rollbackTransactionHandler = new Hono().post(
  '/RollbackTransaction',
  describeRoute({
    operationId: 'RollbackTransaction',
    description:
      'Performs a rollback of a transaction. Rolling back a transaction cancels its changes.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RollbackTransactionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'BadRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'StatementTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StatementTimeoutExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServerErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ForbiddenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ServiceUnavailableError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableErrorSchema)),
          },
        },
      },
      '486': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        resourceArn: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 11, {
            expected: 'a string of at least 11 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
        secretArn: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 11, {
            expected: 'a string of at least 11 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description: 'The name or ARN of the secret that enables access to the DB cluster.',
        }),
        transactionId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 192, {
            expected: 'a string of at most 192 characters',
          }),
        ).annotate({ description: 'The identifier of the transaction to roll back.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
