import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StartEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerStartEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
  describeRoute({
    operationId: 'StartEdgeDeploymentStage',
    description: 'Starts a stage in an edge deployment plan.',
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
      'x-amz-target': "'SageMaker.StartEdgeDeploymentStage'",
    }),
  ),
  validator('json', StartEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
