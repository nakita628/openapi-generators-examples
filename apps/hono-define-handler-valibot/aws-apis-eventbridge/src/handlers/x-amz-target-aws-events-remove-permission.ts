import { Hono } from 'hono'
import { postXAmzTargetAWSEventsRemovePermissionHandler } from '../routes'

export const xAmzTargetAwsEventsRemovePermissionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.RemovePermission',
  postXAmzTargetAWSEventsRemovePermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
