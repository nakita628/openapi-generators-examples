import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.AddTagsToOnPremisesInstances',
  postXAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
