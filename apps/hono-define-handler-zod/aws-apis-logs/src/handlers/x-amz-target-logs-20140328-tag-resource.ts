import { Hono } from 'hono'
import { postXAmzTargetLogs20140328TagResourceHandler } from '../routes'

export const xAmzTargetLogs20140328TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.TagResource',
  postXAmzTargetLogs20140328TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
