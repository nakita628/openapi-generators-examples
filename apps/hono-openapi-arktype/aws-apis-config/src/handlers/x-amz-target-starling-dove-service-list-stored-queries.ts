import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListStoredQueriesResponseSchema,
  ListStoredQueriesRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceListStoredQueriesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListStoredQueries',
  describeRoute({
    operationId: 'ListStoredQueries',
    description:
      'Lists the stored queries for a single Amazon Web Services account and a single Amazon Web Services Region. The default is 100. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStoredQueriesResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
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
      'x-amz-target': "'StarlingDoveService.ListStoredQueries'",
    }),
  ),
  validator('json', ListStoredQueriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
