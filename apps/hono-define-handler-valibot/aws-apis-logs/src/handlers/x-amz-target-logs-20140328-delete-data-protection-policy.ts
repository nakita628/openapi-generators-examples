import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteDataProtectionPolicyHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteDataProtectionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy',
  postXAmzTargetLogs20140328DeleteDataProtectionPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
