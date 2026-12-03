import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OperationTimeoutExceptionSchema,
  GetCrawlerMetricsResponseSchema,
  GetCrawlerMetricsRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetCrawlerMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
  describeRoute({
    operationId: 'GetCrawlerMetrics',
    description: 'Retrieves metrics about specified crawlers.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCrawlerMetricsResponseSchema) } },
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
      'x-amz-target': "'AWSGlue.GetCrawlerMetrics'",
    }),
  ),
  validator('json', GetCrawlerMetricsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
