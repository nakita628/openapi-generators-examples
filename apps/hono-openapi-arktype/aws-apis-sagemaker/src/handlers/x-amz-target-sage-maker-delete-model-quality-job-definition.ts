import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceNotFoundSchema, DeleteModelQualityJobDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
  describeRoute({
    operationId: 'DeleteModelQualityJobDefinition',
    description: 'Deletes the secified model quality monitoring job definition.',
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
      'x-amz-target': "'SageMaker.DeleteModelQualityJobDefinition'",
    }),
  ),
  validator('json', DeleteModelQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
