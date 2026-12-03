import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutAccountPolicyHandler } from '../routes'

export const xAmzTargetLogs20140328PutAccountPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutAccountPolicy',
  postXAmzTargetLogs20140328PutAccountPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
