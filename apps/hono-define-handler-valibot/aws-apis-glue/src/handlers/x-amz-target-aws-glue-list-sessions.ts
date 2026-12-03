import { Hono } from 'hono'
import { postXAmzTargetAWSGlueListSessionsHandler } from '../routes'

export const xAmzTargetAwsGlueListSessionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListSessions',
  postXAmzTargetAWSGlueListSessionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
