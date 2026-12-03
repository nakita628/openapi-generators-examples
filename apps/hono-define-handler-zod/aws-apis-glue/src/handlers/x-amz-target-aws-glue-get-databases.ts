import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetDatabasesHandler } from '../routes'

export const xAmzTargetAwsGlueGetDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDatabases',
  postXAmzTargetAWSGlueGetDatabasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
