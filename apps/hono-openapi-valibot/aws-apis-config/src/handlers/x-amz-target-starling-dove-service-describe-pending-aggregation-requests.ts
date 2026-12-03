import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribePendingAggregationRequestsResponseSchema,
  DescribePendingAggregationRequestsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    describeRoute({
      operationId: 'DescribePendingAggregationRequests',
      description: 'Returns a list of all pending aggregation requests.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribePendingAggregationRequestsResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'InvalidLimitException',
          content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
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
        'x-amz-target': v.literal('StarlingDoveService.DescribePendingAggregationRequests'),
      }),
    ),
    validator('json', DescribePendingAggregationRequestsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
