import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  CatalogIdStringSchema,
  ThrottledExceptionSchema,
  StartQueryPlanningResponseSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  TimestampSchema,
  QueryParameterMapSchema,
  TransactionIdStringSchema,
} from '../components'

export const startQueryPlanningHandler = new Hono().post(
  '/StartQueryPlanning',
  describeRoute({
    operationId: 'StartQueryPlanning',
    description:
      '<p>Submits a request to process a query statement.</p> <p>This operation generates work units that can be retrieved with the <code>GetWorkUnits</code> operation as soon as the query state is WORKUNITS_AVAILABLE or FINISHED.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartQueryPlanningResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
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
      QueryPlanningContext: type({
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
        'DatabaseName?': type(QueryPlanningContextDatabaseNameStringSchema).and(
          type('unknown').describe('The database containing the table.'),
        ),
        'QueryAsOfTime?': type(TimestampSchema).and(
          type('unknown').describe(
            'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
          ),
        ),
        'QueryParameters?': type(QueryParameterMapSchema).and(
          type('unknown').describe('A map consisting of key-value pairs.'),
        ),
        'TransactionId?': type(TransactionIdStringSchema).and(
          type('unknown').describe(
            'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
          ),
        ),
      }).describe('A structure containing information about the query plan.'),
      QueryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('A PartiQL query statement used as an input to the planner service.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
