import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetOnPremisesInstances',
  postXAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
