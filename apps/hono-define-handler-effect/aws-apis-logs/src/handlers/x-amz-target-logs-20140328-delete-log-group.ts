import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DeleteLogGroupHandler } from '../routes'

export const xAmzTargetLogs20140328DeleteLogGroupHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteLogGroup',
  postXAmzTargetLogs20140328DeleteLogGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
