import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListMetricAttributionMetricsResponseSchema,
  ListMetricAttributionMetricsRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeListMetricAttributionMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics',
  describeRoute({
    operationId: 'ListMetricAttributionMetrics',
    description: 'Lists the metrics for the metric attribution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListMetricAttributionMetricsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AmazonPersonalize.ListMetricAttributionMetrics'),
    }),
  ),
  validator('json', ListMetricAttributionMetricsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
