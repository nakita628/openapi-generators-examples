import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopEdgeDeploymentStageHandler } from '../routes'

export const xAmzTargetSageMakerStopEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
  postXAmzTargetSageMakerStopEdgeDeploymentStageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
