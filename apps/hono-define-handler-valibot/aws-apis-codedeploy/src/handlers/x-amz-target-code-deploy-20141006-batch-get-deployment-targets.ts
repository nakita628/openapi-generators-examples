import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentTargets',
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
