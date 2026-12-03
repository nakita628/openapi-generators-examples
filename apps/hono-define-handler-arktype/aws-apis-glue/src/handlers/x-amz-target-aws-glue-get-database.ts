import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDatabaseHandler } from '../routes'

export const xAmzTargetAwsGlueGetDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDatabase',
  postXAmzTargetAWSGlueGetDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
