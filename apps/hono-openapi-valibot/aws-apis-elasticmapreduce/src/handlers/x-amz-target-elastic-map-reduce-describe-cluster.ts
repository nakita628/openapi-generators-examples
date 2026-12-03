import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DescribeClusterOutputSchema,
  DescribeClusterInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDescribeClusterHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeCluster',
  describeRoute({
    operationId: 'DescribeCluster',
    description:
      'Provides cluster-level details including status, hardware and software configuration, VPC settings, and so on.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeClusterOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': v.literal('ElasticMapReduce.DescribeCluster'),
    }),
  ),
  validator('json', DescribeClusterInputSchema),
  (c) => { throw new Error('Not implemented') },
)
