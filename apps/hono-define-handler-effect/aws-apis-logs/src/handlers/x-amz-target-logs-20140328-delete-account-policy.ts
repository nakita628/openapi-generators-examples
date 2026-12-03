import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteAccountPolicyHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteAccountPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteAccountPolicy',
  postXAmzTargetLogs20140328DeleteAccountPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
