import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        'x-amz-target': z.literal('StarlingDoveService.DescribeAggregationAuthorizations'),
      }),
    ),
    validator('json', DescribeAggregationAuthorizationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
