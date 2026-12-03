import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'AmazonPersonalize.ListMetricAttributionMetrics'",
    }),
  ),
  validator('json', ListMetricAttributionMetricsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
