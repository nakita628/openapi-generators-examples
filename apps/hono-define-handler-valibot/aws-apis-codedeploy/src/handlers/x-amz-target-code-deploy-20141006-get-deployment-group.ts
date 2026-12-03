import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006GetDeploymentGroupHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006GetDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentGroup',
  postXAmzTargetCodeDeploy20141006GetDeploymentGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
