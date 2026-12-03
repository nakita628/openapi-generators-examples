import { Hono } from 'hono'
import { postXAmzTargetLogs20140328CreateLogGroupHandler } from '../routes'

export const xAmzTargetLogs20140328CreateLogGroupHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.CreateLogGroup',
  postXAmzTargetLogs20140328CreateLogGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
