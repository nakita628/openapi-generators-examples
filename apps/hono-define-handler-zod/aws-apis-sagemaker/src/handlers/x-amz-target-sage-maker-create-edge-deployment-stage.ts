import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateEdgeDeploymentStageHandler } from '../routes'

export const xAmzTargetSageMakerCreateEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
  postXAmzTargetSageMakerCreateEdgeDeploymentStageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
