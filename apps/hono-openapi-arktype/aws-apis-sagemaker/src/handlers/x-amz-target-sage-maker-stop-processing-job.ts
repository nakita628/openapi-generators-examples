import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceNotFoundSchema, StopProcessingJobRequestSchema } from '../components'

export const xAmzTargetSageMakerStopProcessingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopProcessingJob',
  describeRoute({
    operationId: 'StopProcessingJob',
    description: 'Stops a processing job.',
    responses: {
      '200': { description: 'Success' },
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
      'x-amz-target': "'SageMaker.StopProcessingJob'",
    }),
  ),
  validator('json', StopProcessingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
