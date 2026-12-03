import { Hono } from 'hono'
import { postXAmzTargetLogs20140328CreateLogStreamHandler } from '../routes'

export const xAmzTargetLogs20140328CreateLogStreamHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.CreateLogStream',
  postXAmzTargetLogs20140328CreateLogStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
