import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListTriggersHandler } from '../routes'

export const xAmzTargetAwsGlueListTriggersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListTriggers',
  postXAmzTargetAWSGlueListTriggersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
