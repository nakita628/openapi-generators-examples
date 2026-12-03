import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceLimitExceededSchema, CreateEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
  describeRoute({
    operationId: 'CreateEdgeDeploymentStage',
    description: 'Creates a new stage in an existing edge deployment plan.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': "'SageMaker.CreateEdgeDeploymentStage'",
    }),
  ),
  validator('json', CreateEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
