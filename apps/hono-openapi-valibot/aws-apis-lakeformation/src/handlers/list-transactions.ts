import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        CatalogId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The catalog for which to list transactions. Defaults to the account ID of the caller.',
          ),
        ),
        StatusFilter: v.pipe(
          v.picklist(['ALL', 'COMPLETED', 'ACTIVE', 'COMMITTED', 'ABORTED']),
          v.description(
            ' A filter indicating the status of transactions to return. Options are ALL | COMPLETED | COMMITTED | ABORTED | ACTIVE. The default is <code>ALL</code>.',
          ),
        ),
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('The maximum number of transactions to return in a single call.'),
        ),
        NextToken: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description(
            'A continuation token if this is not the first call to retrieve transactions.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
