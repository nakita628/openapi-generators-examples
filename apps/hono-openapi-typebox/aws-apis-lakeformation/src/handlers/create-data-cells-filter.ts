import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  CreateDataCellsFilterResponseSchema,
  CatalogIdStringSchema,
  NameStringSchema,
  RowFilterSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  VersionStringSchema,
  AlreadyExistsExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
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

export const createDataCellsFilterHandler = new Hono().post(
  '/CreateDataCellsFilter',
  describeRoute({
    operationId: 'CreateDataCellsFilter',
    description:
      'Creates a data cell filter to allow one to grant access to certain columns on certain rows.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateDataCellsFilterResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)),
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
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNumberLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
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
        TableData: Type.Object(
          {
            TableCatalogId: Type.Optional(
              Type.Intersect([
                CatalogIdStringSchema,
                Type.Any({ description: 'The ID of the catalog to which the table belongs.' }),
              ]),
            ),
            DatabaseName: Type.Optional(
              Type.Intersect([
                NameStringSchema,
                Type.Any({ description: 'A database in the Glue Data Catalog.' }),
              ]),
            ),
            TableName: Type.Optional(
              Type.Intersect([
                NameStringSchema,
                Type.Any({ description: 'A table in the database.' }),
              ]),
            ),
            Name: Type.Optional(
              Type.Intersect([
                NameStringSchema,
                Type.Any({ description: 'The name given by the user to the data filter cell.' }),
              ]),
            ),
            RowFilter: Type.Optional(
              Type.Intersect([RowFilterSchema, Type.Any({ description: 'A PartiQL predicate.' })]),
            ),
            ColumnNames: Type.Optional(
              Type.Intersect([
                ColumnNamesSchema,
                Type.Any({ description: 'A list of column names.' }),
              ]),
            ),
            ColumnWildcard: Type.Optional(
              Type.Intersect([
                ColumnWildcardSchema,
                Type.Any({
                  description:
                    '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
                }),
              ]),
            ),
            VersionId: Type.Optional(
              Type.Intersect([
                VersionStringSchema,
                Type.Any({ description: 'The ID of the data cells filter version.' }),
              ]),
            ),
          },
          { description: 'A structure that describes certain columns on certain rows.' },
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
