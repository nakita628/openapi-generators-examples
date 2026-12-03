import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  UpdateExperimentResponseSchema,
  UpdateExperimentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateExperiment',
  describeRoute({
    operationId: 'UpdateExperiment',
    description:
      'Adds, updates, or removes the description of an experiment. Updates the display name of an experiment.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateExperimentResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.UpdateExperiment'),
    }),
  ),
  validator('json', UpdateExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
