import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeProcessingJobResponseSchema,
  DescribeProcessingJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeProcessingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeProcessingJob',
  describeRoute({
    operationId: 'DescribeProcessingJob',
    description: 'Returns a description of a processing job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeProcessingJobResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeProcessingJob'",
    }),
  ),
  validator('json', DescribeProcessingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
