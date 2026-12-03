import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeEdgeDeploymentPlanHandler } from '../routes'

export const xAmzTargetSageMakerDescribeEdgeDeploymentPlanHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan',
  postXAmzTargetSageMakerDescribeEdgeDeploymentPlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
