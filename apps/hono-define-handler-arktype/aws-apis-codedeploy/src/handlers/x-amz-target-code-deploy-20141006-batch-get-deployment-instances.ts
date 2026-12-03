import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentInstances',
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
