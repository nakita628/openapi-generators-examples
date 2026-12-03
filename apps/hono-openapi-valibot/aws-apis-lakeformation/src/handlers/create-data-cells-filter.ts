import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      TableData: v.pipe(
        v.partial(
          v.object({
            TableCatalogId: v.intersect([
              CatalogIdStringSchema,
              v.pipe(v.any(), v.description('The ID of the catalog to which the table belongs.')),
            ]),
            DatabaseName: v.intersect([
              NameStringSchema,
              v.pipe(v.any(), v.description('A database in the Glue Data Catalog.')),
            ]),
            TableName: v.intersect([
              NameStringSchema,
              v.pipe(v.any(), v.description('A table in the database.')),
            ]),
            Name: v.intersect([
              NameStringSchema,
              v.pipe(v.any(), v.description('The name given by the user to the data filter cell.')),
            ]),
            RowFilter: v.intersect([
              RowFilterSchema,
              v.pipe(v.any(), v.description('A PartiQL predicate.')),
            ]),
            ColumnNames: v.intersect([
              ColumnNamesSchema,
              v.pipe(v.any(), v.description('A list of column names.')),
            ]),
            ColumnWildcard: v.intersect([
              ColumnWildcardSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
                ),
              ),
            ]),
            VersionId: v.intersect([
              VersionStringSchema,
              v.pipe(v.any(), v.description('The ID of the data cells filter version.')),
            ]),
          }),
        ),
        v.description('A structure that describes certain columns on certain rows.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
