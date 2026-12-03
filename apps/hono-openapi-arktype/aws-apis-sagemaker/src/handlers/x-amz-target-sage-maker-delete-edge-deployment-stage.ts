import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceInUseSchema, DeleteEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
  describeRoute({
    operationId: 'DeleteEdgeDeploymentStage',
    description:
      'Delete a stage in an edge deployment plan if (and only if) the stage is inactive.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': "'SageMaker.DeleteEdgeDeploymentStage'",
    }),
  ),
  validator('json', DeleteEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
