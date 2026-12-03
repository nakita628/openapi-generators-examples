import { Hono } from 'hono'
import { postXAmzTargetAWSGlueRunStatementHandler } from '../routes'

export const xAmzTargetAwsGlueRunStatementHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.RunStatement',
  postXAmzTargetAWSGlueRunStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
