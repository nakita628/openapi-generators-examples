import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutResourcePolicyHandler } from '../routes'

export const xAmzTargetLogs20140328PutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutResourcePolicy',
  postXAmzTargetLogs20140328PutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
