import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  UpdateTrainingJobResponseSchema,
  UpdateTrainingJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateTrainingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateTrainingJob',
  describeRoute({
    operationId: 'UpdateTrainingJob',
    description:
      'Update a model training job to request a new Debugger profiling configuration or to change warm pool retention length.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTrainingJobResponseSchema) } },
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
      'x-amz-target': "'SageMaker.UpdateTrainingJob'",
    }),
  ),
  validator('json', UpdateTrainingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
