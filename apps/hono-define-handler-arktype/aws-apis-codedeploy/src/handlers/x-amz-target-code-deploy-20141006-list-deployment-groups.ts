import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListDeploymentGroupsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListDeploymentGroupsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentGroups',
  postXAmzTargetCodeDeploy20141006ListDeploymentGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
