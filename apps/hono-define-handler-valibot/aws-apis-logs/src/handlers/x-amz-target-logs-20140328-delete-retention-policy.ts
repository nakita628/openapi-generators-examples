import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteRetentionPolicyHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteRetentionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy',
  postXAmzTargetLogs20140328DeleteRetentionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
