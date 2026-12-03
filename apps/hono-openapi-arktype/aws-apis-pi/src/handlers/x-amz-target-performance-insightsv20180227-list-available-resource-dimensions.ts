import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArgumentExceptionSchema,
  InternalServiceErrorSchema,
  NotAuthorizedExceptionSchema,
  ListAvailableResourceDimensionsResponseSchema,
  ListAvailableResourceDimensionsRequestSchema,
} from '../components'

export const xAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsHandler =
  new Hono().post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.ListAvailableResourceDimensions',
    describeRoute({
      operationId: 'ListAvailableResourceDimensions',
      description:
        'Retrieve the dimensions that can be queried for each specified metric type on a specified DB instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListAvailableResourceDimensionsResponseSchema) },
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
        'x-amz-target': "'PerformanceInsightsv20180227.ListAvailableResourceDimensions'",
      }),
    ),
    validator('json', ListAvailableResourceDimensionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
