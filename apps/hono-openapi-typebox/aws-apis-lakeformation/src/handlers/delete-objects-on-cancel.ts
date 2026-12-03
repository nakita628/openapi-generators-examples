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
  TransactionCanceledExceptionSchema,
  DeleteObjectsOnCancelResponseSchema,
  VirtualObjectSchema,
  ResourceNotReadyExceptionSchema,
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

export const deleteObjectsOnCancelHandler = new Hono().post(
  '/DeleteObjectsOnCancel',
  describeRoute({
    operationId: 'DeleteObjectsOnCancel',
    description:
      '<p>For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. </p> <p> The Glue ETL library function <code>write_dynamic_frame.from_catalog()</code> includes an option to automatically call <code>DeleteObjectsOnCancel</code> before writes. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/transactions-data-operations.html#rolling-back-writes">Rolling Back Amazon S3 Writes</a>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteObjectsOnCancelResponseSchema)),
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
        description: 'ResourceNotReadyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotReadyExceptionSchema)),
          },
        },
      },
      '487': {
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
              'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
          }),
        ),
        DatabaseName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The database that contains the governed table.',
        }),
        TableName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The name of the governed table.',
        }),
        TransactionId: Type.String({
          pattern: '[\\p{L}\\p{N}\\p{P}]*',
          minLength: 1,
          maxLength: 255,
          description: 'ID of the transaction that the writes occur in.',
        }),
        Objects: Type.Array(VirtualObjectSchema, {
          minItems: 1,
          maxItems: 100,
          description:
            'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
