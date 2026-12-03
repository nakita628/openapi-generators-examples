import { Hono } from 'hono'
import { postXAmzTargetAWSGlueDeleteDatabaseHandler } from '../routes'

export const xAmzTargetAwsGlueDeleteDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteDatabase',
  postXAmzTargetAWSGlueDeleteDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
