import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteEdgeDeploymentPlanHandler } from '../routes'

export const xAmzTargetSageMakerDeleteEdgeDeploymentPlanHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
  postXAmzTargetSageMakerDeleteEdgeDeploymentPlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
