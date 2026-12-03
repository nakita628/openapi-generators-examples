import { Hono } from 'hono'
import { postXAmzTargetAWSEventsPutPermissionHandler } from '../routes'

export const xAmzTargetAwsEventsPutPermissionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutPermission',
  postXAmzTargetAWSEventsPutPermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
