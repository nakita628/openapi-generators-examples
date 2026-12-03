import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus',
    postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
