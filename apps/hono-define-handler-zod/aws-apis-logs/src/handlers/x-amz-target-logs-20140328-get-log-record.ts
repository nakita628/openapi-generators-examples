import { Hono } from 'hono'
import { postXAmzTargetLogs20140328GetLogRecordHandler } from '../routes'

export const xAmzTargetLogs20140328GetLogRecordHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.GetLogRecord',
  postXAmzTargetLogs20140328GetLogRecordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
