import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  DeleteInferenceExperimentResponseSchema,
  DeleteInferenceExperimentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
  describeRoute({
    operationId: 'DeleteInferenceExperiment',
    description:
      '<p>Deletes an inference experiment.</p> <note> <p> This operation does not delete your endpoint, variants, or any underlying resources. This operation only deletes the metadata of your experiment. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteInferenceExperimentResponseSchema) },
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
      'x-amz-target': z.literal('SageMaker.DeleteInferenceExperiment'),
    }),
  ),
  validator('json', DeleteInferenceExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
