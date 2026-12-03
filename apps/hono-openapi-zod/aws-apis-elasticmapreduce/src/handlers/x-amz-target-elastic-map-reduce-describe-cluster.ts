import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.DescribeCluster'),
    }),
  ),
  validator('json', DescribeClusterInputSchema),
  (c) => { throw new Error('Not implemented') },
)
