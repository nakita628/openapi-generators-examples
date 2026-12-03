import { Hono } from 'hono'
import { postXAmzTargetLogs20140328GetDataProtectionPolicyHandler } from '../routes'

export const xAmzTargetLogs20140328GetDataProtectionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy',
  postXAmzTargetLogs20140328GetDataProtectionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
