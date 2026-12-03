import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateEdgePackagingJob'",
    }),
  ),
  validator('json', CreateEdgePackagingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
