import { Hono } from 'hono'
import { postXAmzTargetLogs20140328TagLogGroupHandler } from '../routes'

export const xAmzTargetLogs20140328TagLogGroupHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.TagLogGroup',
  postXAmzTargetLogs20140328TagLogGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
