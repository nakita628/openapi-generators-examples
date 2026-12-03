import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerStopEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
  sValidator(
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
  sValidator('json', StopEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
