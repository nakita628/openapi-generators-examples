import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteTriggerHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteTriggerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteTrigger',
  postXAmzTargetAWSGlueDeleteTriggerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
