import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceNotFoundSchema, DeleteDataQualityJobDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteDataQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
  describeRoute({
    operationId: 'DeleteDataQualityJobDefinition',
    description: 'Deletes a data quality monitoring job definition.',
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
      'x-amz-target': "'SageMaker.DeleteDataQualityJobDefinition'",
    }),
  ),
  validator('json', DeleteDataQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
