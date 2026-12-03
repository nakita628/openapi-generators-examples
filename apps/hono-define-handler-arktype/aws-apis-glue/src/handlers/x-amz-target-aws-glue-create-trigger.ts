import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateTriggerHandler } from '../routes'

export const xAmzTargetAwsGlueCreateTriggerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateTrigger',
  postXAmzTargetAWSGlueCreateTriggerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
