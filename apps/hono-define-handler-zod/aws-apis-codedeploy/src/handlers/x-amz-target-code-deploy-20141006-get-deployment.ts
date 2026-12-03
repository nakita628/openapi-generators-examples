import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006GetDeploymentHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006GetDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeployment',
  postXAmzTargetCodeDeploy20141006GetDeploymentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
