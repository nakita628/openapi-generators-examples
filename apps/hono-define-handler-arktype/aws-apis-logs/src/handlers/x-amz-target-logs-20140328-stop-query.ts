import { Hono } from 'hono'
import { postXAmzTargetLogs20140328StopQueryHandler } from '../routes'

export const xAmzTargetLogs20140328StopQueryHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.StopQuery',
  postXAmzTargetLogs20140328StopQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
