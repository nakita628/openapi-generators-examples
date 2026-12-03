import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHealth_20160804.DescribeEntityAggregates'),
    }),
  ),
  validator('json', DescribeEntityAggregatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
