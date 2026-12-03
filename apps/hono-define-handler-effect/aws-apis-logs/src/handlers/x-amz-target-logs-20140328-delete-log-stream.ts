import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteLogStreamHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteLogStreamHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteLogStream',
  postXAmzTargetLogs20140328DeleteLogStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
