import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSHealth_20160804.DescribeEntityAggregates'),
    }),
  ),
  validator('json', DescribeEntityAggregatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
