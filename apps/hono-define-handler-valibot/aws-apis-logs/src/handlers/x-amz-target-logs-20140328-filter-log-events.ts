import { Hono } from 'hono'
import { postXAmzTargetLogs20140328FilterLogEventsHandler } from '../routes'

export const xAmzTargetLogs20140328FilterLogEventsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.FilterLogEvents',
  postXAmzTargetLogs20140328FilterLogEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
