import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStopTriggerHandler } from '../routes'

export const xAmzTargetAwsGlueStopTriggerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopTrigger',
  postXAmzTargetAWSGlueStopTriggerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
