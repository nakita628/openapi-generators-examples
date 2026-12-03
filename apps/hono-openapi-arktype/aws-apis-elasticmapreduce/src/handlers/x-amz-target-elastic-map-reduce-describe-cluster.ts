import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeCluster'",
    }),
  ),
  validator('json', DescribeClusterInputSchema),
  (c) => { throw new Error('Not implemented') },
)
