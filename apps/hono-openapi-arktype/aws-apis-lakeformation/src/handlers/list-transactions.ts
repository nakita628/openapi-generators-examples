import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ListTransactionsResponseSchema,
} from '../components'

export const listTransactionsHandler = new Hono().post(
  '/ListTransactions',
  describeRoute({
    operationId: 'ListTransactions',
    description:
      '<p>Returns metadata about transactions and their status. To prevent the response from growing indefinitely, only uncommitted transactions and those available for time-travel queries are returned.</p> <p>This operation can help you identify uncommitted transactions or to get information about transactions.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTransactionsResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The catalog for which to list transactions. Defaults to the account ID of the caller.',
        ),
      'StatusFilter?': type("'ALL' | 'COMPLETED' | 'ACTIVE' | 'COMMITTED' | 'ABORTED'").describe(
        ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of transactions to return in a single call.',
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('A continuation token if this is not the first call to retrieve transactions.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
