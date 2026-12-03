import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StopEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerStopEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
  describeRoute({
    operationId: 'StopEdgeDeploymentStage',
    description: 'Stops a stage in an edge deployment plan.',
    responses: { '200': { description: 'Success' } },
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
      'x-amz-target': "'SageMaker.StopEdgeDeploymentStage'",
    }),
  ),
  validator('json', StopEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
