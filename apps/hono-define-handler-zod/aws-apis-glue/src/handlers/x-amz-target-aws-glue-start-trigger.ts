import { Hono } from 'hono'
import { postXAmzTargetAWSGlueStartTriggerHandler } from '../routes'

export const xAmzTargetAwsGlueStartTriggerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartTrigger',
  postXAmzTargetAWSGlueStartTriggerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
