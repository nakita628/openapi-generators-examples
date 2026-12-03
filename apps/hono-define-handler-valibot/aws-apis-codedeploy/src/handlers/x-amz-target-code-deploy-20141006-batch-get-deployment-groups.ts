import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentGroups',
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentGroupsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
