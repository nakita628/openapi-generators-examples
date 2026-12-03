import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeDeploy_20141006.SkipWaitTimeForInstanceTermination',
    postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
