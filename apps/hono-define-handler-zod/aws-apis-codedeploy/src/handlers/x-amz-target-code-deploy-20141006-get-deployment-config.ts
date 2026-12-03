import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006GetDeploymentConfigHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006GetDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentConfig',
  postXAmzTargetCodeDeploy20141006GetDeploymentConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
