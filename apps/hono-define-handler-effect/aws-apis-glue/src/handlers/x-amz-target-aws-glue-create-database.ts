import { Hono } from 'hono'
import { postXAmzTargetAWSGlueCreateDatabaseHandler } from '../routes'

export const xAmzTargetAwsGlueCreateDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateDatabase',
  postXAmzTargetAWSGlueCreateDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
