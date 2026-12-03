import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutRetentionPolicyHandler } from '../routes'

export const xAmzTargetLogs20140328PutRetentionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutRetentionPolicy',
  postXAmzTargetLogs20140328PutRetentionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
