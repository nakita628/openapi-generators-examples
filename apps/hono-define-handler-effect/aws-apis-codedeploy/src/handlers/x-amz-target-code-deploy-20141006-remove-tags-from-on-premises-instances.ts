import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances',
  postXAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
