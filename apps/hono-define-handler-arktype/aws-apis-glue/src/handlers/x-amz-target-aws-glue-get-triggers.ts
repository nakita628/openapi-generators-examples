import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetTriggersHandler } from '../routes'

export const xAmzTargetAwsGlueGetTriggersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetTriggers',
  postXAmzTargetAWSGlueGetTriggersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
