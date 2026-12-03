import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const createDataCellsFilterHandler = new Hono().post(
  '/CreateDataCellsFilter',
  describeRoute({
    operationId: 'CreateDataCellsFilter',
    description:
      'Creates a data cell filter to allow one to grant access to certain columns on certain rows.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateDataCellsFilterResponseSchema) } },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': { schema: resolver(ResourceNumberLimitExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '485': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '486': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      TableData: z
        .object({
          TableCatalogId: z
            .intersection(
              CatalogIdStringSchema,
              z.any().meta({ description: 'The ID of the catalog to which the table belongs.' }),
            )
            .exactOptional(),
          DatabaseName: z
            .intersection(
              NameStringSchema,
              z.any().meta({ description: 'A database in the Glue Data Catalog.' }),
            )
            .exactOptional(),
          TableName: z
            .intersection(
              NameStringSchema,
              z.any().meta({ description: 'A table in the database.' }),
            )
            .exactOptional(),
          Name: z
            .intersection(
              NameStringSchema,
              z.any().meta({ description: 'The name given by the user to the data filter cell.' }),
            )
            .exactOptional(),
          RowFilter: z
            .intersection(RowFilterSchema, z.any().meta({ description: 'A PartiQL predicate.' }))
            .exactOptional(),
          ColumnNames: z
            .intersection(
              ColumnNamesSchema,
              z.any().meta({ description: 'A list of column names.' }),
            )
            .exactOptional(),
          ColumnWildcard: z
            .intersection(
              ColumnWildcardSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
                }),
            )
            .exactOptional(),
          VersionId: z
            .intersection(
              VersionStringSchema,
              z.any().meta({ description: 'The ID of the data cells filter version.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A structure that describes certain columns on certain rows.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
