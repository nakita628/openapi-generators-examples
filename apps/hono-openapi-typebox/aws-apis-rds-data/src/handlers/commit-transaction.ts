import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  StatementTimeoutExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  ServiceUnavailableErrorSchema,
  CommitTransactionResponseSchema,
  NotFoundExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const commitTransactionHandler = new Hono().post(
  '/CommitTransaction',
  describeRoute({
    operationId: 'CommitTransaction',
    description:
      'Ends a SQL transaction started with the <code>BeginTransaction</code> operation and commits the changes.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CommitTransactionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '481': {
        description: 'BadRequestException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
        },
      },
      '482': {
        description: 'StatementTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StatementTimeoutExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServerErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ForbiddenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
        },
      },
      '485': {
        description: 'ServiceUnavailableError',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableErrorSchema)),
          },
        },
      },
      '486': {
        description: 'NotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        resourceArn: Type.String({
          minLength: 11,
          maxLength: 100,
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
        secretArn: Type.String({
          minLength: 11,
          maxLength: 100,
          description: 'The name or ARN of the secret that enables access to the DB cluster.',
        }),
        transactionId: Type.String({
          minLength: 0,
          maxLength: 192,
          description: 'The identifier of the transaction to end and commit.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
