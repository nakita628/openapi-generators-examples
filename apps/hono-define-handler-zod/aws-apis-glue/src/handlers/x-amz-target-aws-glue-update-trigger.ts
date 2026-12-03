import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateTriggerHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateTriggerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateTrigger',
  postXAmzTargetAWSGlueUpdateTriggerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
