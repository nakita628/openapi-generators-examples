import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006GetDeploymentTargetHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006GetDeploymentTargetHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentTarget',
  postXAmzTargetCodeDeploy20141006GetDeploymentTargetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
