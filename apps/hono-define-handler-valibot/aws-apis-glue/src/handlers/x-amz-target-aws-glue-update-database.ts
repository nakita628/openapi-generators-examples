import { Hono } from 'hono'
import { postXAmzTargetAWSGlueUpdateDatabaseHandler } from '../routes'

export const xAmzTargetAwsGlueUpdateDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateDatabase',
  postXAmzTargetAWSGlueUpdateDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
