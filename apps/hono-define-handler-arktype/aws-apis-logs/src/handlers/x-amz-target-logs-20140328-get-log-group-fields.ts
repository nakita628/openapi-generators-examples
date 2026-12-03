import { Hono } from 'hono'
import { postXAmzTargetLogs20140328GetLogGroupFieldsHandler } from '../routes'

export const xAmzTargetLogs20140328GetLogGroupFieldsHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.GetLogGroupFields',
  postXAmzTargetLogs20140328GetLogGroupFieldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
