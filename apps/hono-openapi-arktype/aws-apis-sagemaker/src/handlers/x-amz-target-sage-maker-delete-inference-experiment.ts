import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DeleteInferenceExperiment'",
    }),
  ),
  validator('json', DeleteInferenceExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
