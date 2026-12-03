import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListOnPremisesInstancesHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListOnPremisesInstances',
  postXAmzTargetCodeDeploy20141006ListOnPremisesInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
