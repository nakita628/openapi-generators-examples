import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteResourcePolicyHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteResourcePolicy',
  postXAmzTargetLogs20140328DeleteResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
