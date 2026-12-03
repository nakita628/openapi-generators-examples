import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  TransactionCommittedExceptionSchema,
  TransactionCanceledExceptionSchema,
  ResourceNotReadyExceptionSchema,
  GetTableObjectsResponseSchema,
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

export const getTableObjectsHandler = new Hono().post(
  '/GetTableObjects',
  describeRoute({
    operationId: 'GetTableObjects',
    description:
      'Returns the set of Amazon S3 objects that make up the specified governed table. A transaction ID or timestamp can be specified for time-travel queries.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetTableObjectsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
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
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
              'The catalog containing the governed table. Defaults to the caller’s account.',
          }),
        ),
        DatabaseName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The database containing the governed table.',
        }),
        TableName: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The governed table for which to retrieve objects.',
        }),
        TransactionId: Type.Optional(
          Type.String({
            pattern: '[\\p{L}\\p{N}\\p{P}]*',
            minLength: 1,
            maxLength: 255,
            description:
              'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
          }),
        ),
        QueryAsOfTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
          }),
        ),
        PartitionPredicate: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description:
              '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description: 'Specifies how many values to return in a page.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            maxLength: 4096,
            description:
              'A continuation token if this is not the first call to retrieve these objects.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
