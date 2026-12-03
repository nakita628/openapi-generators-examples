import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeEntityAggregatesResponseSchema,
  DescribeEntityAggregatesRequestSchema,
} from '../components'

export const xAmzTargetAwsHealth20160804DescribeEntityAggregatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
  describeRoute({
    operationId: 'DescribeEntityAggregates',
    description:
      'Returns the number of entities that are affected by each of the specified events.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeEntityAggregatesResponseSchema) },
        },
      },
    },
  }),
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
      'x-amz-target': "'AWSHealth_20160804.DescribeEntityAggregates'",
    }),
  ),
  validator('json', DescribeEntityAggregatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
