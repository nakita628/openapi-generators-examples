import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceNotFoundSchema, DeleteModelBiasJobDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelBiasJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
  describeRoute({
    operationId: 'DeleteModelBiasJobDefinition',
    description: 'Deletes an Amazon SageMaker model bias job definition.',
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
      'x-amz-target': "'SageMaker.DeleteModelBiasJobDefinition'",
    }),
  ),
  validator('json', DeleteModelBiasJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
