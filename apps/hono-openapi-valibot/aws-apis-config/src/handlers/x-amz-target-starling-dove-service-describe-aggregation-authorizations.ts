import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeAggregationAuthorizationsResponseSchema,
  DescribeAggregationAuthorizationsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    describeRoute({
      operationId: 'DescribeAggregationAuthorizations',
      description:
        'Returns a list of authorizations granted to various aggregator accounts and regions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeAggregationAuthorizationsResponseSchema),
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
        'x-amz-target': v.literal('StarlingDoveService.DescribeAggregationAuthorizations'),
      }),
    ),
    validator('json', DescribeAggregationAuthorizationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
