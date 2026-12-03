import { Hono } from 'hono'
import { postXAmzTargetSageMakerListEdgeDeploymentPlansHandler } from '../routes'

export const xAmzTargetSageMakerListEdgeDeploymentPlansHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans',
  postXAmzTargetSageMakerListEdgeDeploymentPlansHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
