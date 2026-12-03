import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListDeploymentInstancesHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListDeploymentInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentInstances',
  postXAmzTargetCodeDeploy20141006ListDeploymentInstancesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
