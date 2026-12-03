import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'Table?': type({
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          ),
        ),
        'DatabaseName?': type(NameStringSchema).and(
          type('unknown').describe(
            'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
          ),
        ),
        'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the table.')),
        'TableWildcard?': type(TableWildcardSchema).and(
          type('unknown').describe(
            '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
          ),
        ),
      }).describe(
        'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
      ),
      'NextToken?': type('string').describe(
        'A continuation token, if this is a continuation call.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum size of the response.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
