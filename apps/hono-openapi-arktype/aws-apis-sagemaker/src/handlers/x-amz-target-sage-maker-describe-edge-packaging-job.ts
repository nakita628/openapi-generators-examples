import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeEdgePackagingJob'",
    }),
  ),
  validator('json', DescribeEdgePackagingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
