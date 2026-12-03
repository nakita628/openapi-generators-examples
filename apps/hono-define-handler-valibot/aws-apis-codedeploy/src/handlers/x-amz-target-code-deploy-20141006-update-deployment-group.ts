import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006UpdateDeploymentGroupHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006UpdateDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UpdateDeploymentGroup',
  postXAmzTargetCodeDeploy20141006UpdateDeploymentGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
