import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ConcurrentModificationExceptionSchema,
  TransactionCommittedExceptionSchema,
  TransactionCommitInProgressExceptionSchema,
  TransactionCanceledExceptionSchema,
  ResourceNotReadyExceptionSchema,
  UpdateTableObjectsResponseSchema,
  WriteOperationSchema,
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

export const updateTableObjectsHandler = new Hono().post(
  '/UpdateTableObjects',
  describeRoute({
    operationId: 'UpdateTableObjects',
    description:
      'Updates the manifest of Amazon S3 objects that make up the specified governed table.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateTableObjectsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TransactionCommittedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TransactionCommittedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TransactionCanceledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TransactionCanceledExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'TransactionCommitInProgressException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TransactionCommitInProgressExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ResourceNotReadyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotReadyExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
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
        CatalogId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
          }),
        ),
        DatabaseName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The database containing the governed table to update.',
        }),
        TableName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The governed table to update.',
        }),
        TransactionId: Type.Optional(
          Type.String({
            pattern: '[\\p{L}\\p{N}\\p{P}]*',
            minLength: 1,
            maxLength: 255,
            description: 'The transaction at which to do the write.',
          }),
        ),
        WriteOperations: Type.Array(WriteOperationSchema, {
          minItems: 1,
          maxItems: 100,
          description:
            'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
