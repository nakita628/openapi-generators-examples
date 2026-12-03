import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateEdgeDeploymentPlanHandler } from '../routes'

export const xAmzTargetSageMakerCreateEdgeDeploymentPlanHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
  postXAmzTargetSageMakerCreateEdgeDeploymentPlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
