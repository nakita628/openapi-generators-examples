import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidResourceExceptionSchema,
  DescribeClusterResultSchema,
  DescribeClusterRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
  describeRoute({
    operationId: 'DescribeCluster',
    description:
      'Returns information about a specific cluster including shipping information, cluster status, and other important metadata.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeClusterResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.DescribeCluster'),
    }),
  ),
  validator('json', DescribeClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
