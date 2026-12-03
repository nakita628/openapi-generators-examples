import { Hono } from 'hono'
import { postXAmzTargetAWSGlueGetStatementHandler } from '../routes'

export const xAmzTargetAwsGlueGetStatementHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetStatement',
  postXAmzTargetAWSGlueGetStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
