import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutDataProtectionPolicyHandler } from '../routes'

export const xAmzTargetLogs20140328PutDataProtectionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy',
  postXAmzTargetLogs20140328PutDataProtectionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
