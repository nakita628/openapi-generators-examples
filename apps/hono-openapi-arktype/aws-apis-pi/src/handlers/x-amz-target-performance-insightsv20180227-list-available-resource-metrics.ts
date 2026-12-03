import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArgumentExceptionSchema,
  InternalServiceErrorSchema,
  NotAuthorizedExceptionSchema,
  ListAvailableResourceMetricsResponseSchema,
  ListAvailableResourceMetricsRequestSchema,
} from '../components'

export const xAmzTargetPerformanceInsightsv20180227ListAvailableResourceMetricsHandler =
  new Hono().post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceMetrics',
    describeRoute({
      operationId: 'ListAvailableResourceMetrics',
      description:
        'Retrieve metrics of the specified types that can be queried for a specified DB instance. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListAvailableResourceMetricsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '481': {
          description: 'InternalServiceError',
          content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
        },
        '482': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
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
        'x-amz-target': "'PerformanceInsightsv20180227.ListAvailableResourceMetrics'",
      }),
    ),
    validator('json', ListAvailableResourceMetricsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
