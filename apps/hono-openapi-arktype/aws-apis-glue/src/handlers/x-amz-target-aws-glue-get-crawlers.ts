import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OperationTimeoutExceptionSchema,
  GetCrawlersResponseSchema,
  GetCrawlersRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetCrawlersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawlers',
  describeRoute({
    operationId: 'GetCrawlers',
    description: 'Retrieves metadata for all crawlers defined in the customer account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCrawlersResponseSchema) } },
      },
      '480': {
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
      'x-amz-target': "'AWSGlue.GetCrawlers'",
    }),
  ),
  validator('json', GetCrawlersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
