import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeEdgePackagingJobResponseSchema,
  DescribeEdgePackagingJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeEdgePackagingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEdgePackagingJob',
  describeRoute({
    operationId: 'DescribeEdgePackagingJob',
    description: 'A description of edge packaging jobs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeEdgePackagingJobResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeEdgePackagingJob'),
    }),
  ),
  validator('json', DescribeEdgePackagingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
