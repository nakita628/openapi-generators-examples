import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListDeploymentConfigsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListDeploymentConfigsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentConfigs',
  postXAmzTargetCodeDeploy20141006ListDeploymentConfigsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
