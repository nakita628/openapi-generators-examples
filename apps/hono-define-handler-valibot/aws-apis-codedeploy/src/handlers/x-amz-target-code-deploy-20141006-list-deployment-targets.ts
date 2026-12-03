import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListDeploymentTargetsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListDeploymentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentTargets',
  postXAmzTargetCodeDeploy20141006ListDeploymentTargetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
