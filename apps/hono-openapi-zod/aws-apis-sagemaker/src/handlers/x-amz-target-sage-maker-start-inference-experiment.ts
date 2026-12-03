import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  StartInferenceExperimentResponseSchema,
  StartInferenceExperimentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerStartInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartInferenceExperiment',
  describeRoute({
    operationId: 'StartInferenceExperiment',
    description: 'Starts an inference experiment.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StartInferenceExperimentResponseSchema) },
        },
      },
      '480': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': z.literal('SageMaker.StartInferenceExperiment'),
    }),
  ),
  validator('json', StartInferenceExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
