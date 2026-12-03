import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'StarlingDoveService.DescribePendingAggregationRequests'",
      }),
    ),
    validator('json', DescribePendingAggregationRequestsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
