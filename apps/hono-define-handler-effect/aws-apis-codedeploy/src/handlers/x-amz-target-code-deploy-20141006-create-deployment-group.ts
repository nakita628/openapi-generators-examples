import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006CreateDeploymentGroupHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006CreateDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentGroup',
  postXAmzTargetCodeDeploy20141006CreateDeploymentGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
