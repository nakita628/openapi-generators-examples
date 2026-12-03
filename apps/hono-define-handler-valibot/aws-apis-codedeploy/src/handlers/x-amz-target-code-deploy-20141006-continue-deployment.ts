import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ContinueDeploymentHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ContinueDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ContinueDeployment',
  postXAmzTargetCodeDeploy20141006ContinueDeploymentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
