import { Hono } from 'hono'
import { postXAmzTargetLogs20140328GetLogEventsHandler } from '../routes'

export const xAmzTargetLogs20140328GetLogEventsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.GetLogEvents',
  postXAmzTargetLogs20140328GetLogEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
