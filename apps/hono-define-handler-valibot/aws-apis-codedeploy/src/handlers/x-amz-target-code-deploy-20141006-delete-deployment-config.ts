import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006DeleteDeploymentConfigHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006DeleteDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentConfig',
  postXAmzTargetCodeDeploy20141006DeleteDeploymentConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
