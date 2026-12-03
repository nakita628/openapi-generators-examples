import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteSubscriptionFilterHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteSubscriptionFilterHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter',
  postXAmzTargetLogs20140328DeleteSubscriptionFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
