import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutDestinationPolicyHandler } from '../routes'

export const xAmzTargetLogs20140328PutDestinationPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutDestinationPolicy',
  postXAmzTargetLogs20140328PutDestinationPolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
