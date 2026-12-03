import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006CreateDeploymentConfigHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006CreateDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentConfig',
  postXAmzTargetCodeDeploy20141006CreateDeploymentConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
