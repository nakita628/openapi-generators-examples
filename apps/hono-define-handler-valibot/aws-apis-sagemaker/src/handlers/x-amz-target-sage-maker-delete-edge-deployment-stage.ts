import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteEdgeDeploymentStageHandler } from '../routes'

export const xAmzTargetSageMakerDeleteEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
  postXAmzTargetSageMakerDeleteEdgeDeploymentStageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
