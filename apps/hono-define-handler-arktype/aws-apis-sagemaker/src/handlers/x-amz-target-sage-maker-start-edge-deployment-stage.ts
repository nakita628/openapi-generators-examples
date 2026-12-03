import { Hono } from 'hono'
import { postXAmzTargetSageMakerStartEdgeDeploymentStageHandler } from '../routes'

export const xAmzTargetSageMakerStartEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
  postXAmzTargetSageMakerStartEdgeDeploymentStageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
