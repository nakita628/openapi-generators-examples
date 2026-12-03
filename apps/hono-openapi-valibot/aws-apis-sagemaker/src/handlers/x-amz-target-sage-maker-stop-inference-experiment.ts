import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  StopInferenceExperimentResponseSchema,
  StopInferenceExperimentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerStopInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopInferenceExperiment',
  describeRoute({
    operationId: 'StopInferenceExperiment',
    description: 'Stops an inference experiment.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(StopInferenceExperimentResponseSchema) },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.StopInferenceExperiment'),
    }),
  ),
  validator('json', StopInferenceExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
