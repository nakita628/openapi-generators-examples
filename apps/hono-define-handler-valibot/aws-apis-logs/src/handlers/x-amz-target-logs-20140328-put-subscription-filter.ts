import { Hono } from 'hono'
import { postXAmzTargetLogs20140328PutSubscriptionFilterHandler } from '../routes'

export const xAmzTargetLogs20140328PutSubscriptionFilterHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.PutSubscriptionFilter',
  postXAmzTargetLogs20140328PutSubscriptionFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
