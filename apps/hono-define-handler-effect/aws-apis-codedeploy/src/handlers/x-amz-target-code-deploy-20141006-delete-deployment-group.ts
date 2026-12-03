import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006DeleteDeploymentGroupHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006DeleteDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentGroup',
  postXAmzTargetCodeDeploy20141006DeleteDeploymentGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
