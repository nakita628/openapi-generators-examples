import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  CatalogIdStringSchema,
  NameStringSchema,
  ListDataCellsFilterResponseSchema,
  TableWildcardSchema,
} from '../components'

export const listDataCellsFilterHandler = new Hono().post(
  '/ListDataCellsFilter',
  describeRoute({
    operationId: 'ListDataCellsFilter',
    description: 'Lists all the data cell filters on a table.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDataCellsFilterResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    v.partial(
      v.object({
        Table: v.pipe(
          v.partial(
            v.object({
              CatalogId: v.intersect([
                CatalogIdStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
                  ),
                ),
              ]),
              DatabaseName: v.intersect([
                NameStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
                  ),
                ),
              ]),
              Name: v.intersect([
                NameStringSchema,
                v.pipe(v.any(), v.description('The name of the table.')),
              ]),
              TableWildcard: v.intersect([
                TableWildcardSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        NextToken: v.pipe(
          v.string(),
          v.description('A continuation token, if this is a continuation call.'),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('The maximum size of the response.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
