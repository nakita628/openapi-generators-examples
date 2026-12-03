import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceLimitExceededSchema, CreateEdgePackagingJobRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateEdgePackagingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
  describeRoute({
    operationId: 'CreateEdgePackagingJob',
    description:
      'Starts a SageMaker Edge Manager model packaging job. Edge Manager will use the model artifacts from the Amazon Simple Storage Service bucket that you specify. After the model has been packaged, Amazon SageMaker saves the resulting artifacts to an S3 bucket that you specify.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': z.literal('SageMaker.CreateEdgePackagingJob'),
    }),
  ),
  validator('json', CreateEdgePackagingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
