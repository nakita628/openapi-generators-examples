import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AWSGlue.GetCrawlerMetrics'),
    }),
  ),
  validator('json', GetCrawlerMetricsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
