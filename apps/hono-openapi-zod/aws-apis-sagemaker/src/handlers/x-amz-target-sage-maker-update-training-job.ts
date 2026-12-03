import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.UpdateTrainingJob'),
    }),
  ),
  validator('json', UpdateTrainingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
