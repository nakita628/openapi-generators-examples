import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('PerformanceInsightsv20180227.ListAvailableResourceDimensions'),
      }),
    ),
    validator('json', ListAvailableResourceDimensionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
