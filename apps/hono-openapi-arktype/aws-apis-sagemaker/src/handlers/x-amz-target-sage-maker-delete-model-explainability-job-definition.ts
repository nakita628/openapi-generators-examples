import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DeleteModelExplainabilityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelExplainabilityJobDefinition',
  describeRoute({
    operationId: 'DeleteModelExplainabilityJobDefinition',
    description: 'Deletes an Amazon SageMaker model explainability job definition.',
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
      'x-amz-target': "'SageMaker.DeleteModelExplainabilityJobDefinition'",
    }),
  ),
  validator('json', DeleteModelExplainabilityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
