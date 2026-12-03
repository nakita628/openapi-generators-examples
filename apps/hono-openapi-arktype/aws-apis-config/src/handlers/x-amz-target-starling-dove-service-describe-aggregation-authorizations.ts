import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        'x-amz-target': "'StarlingDoveService.DescribeAggregationAuthorizations'",
      }),
    ),
    validator('json', DescribeAggregationAuthorizationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
