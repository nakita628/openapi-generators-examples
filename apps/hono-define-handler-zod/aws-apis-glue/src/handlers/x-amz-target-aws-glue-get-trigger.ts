import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetTriggerHandler } from '../routes'

export const xAmzTargetAwsGlueGetTriggerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetTrigger',
  postXAmzTargetAWSGlueGetTriggerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
