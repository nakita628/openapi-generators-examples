import { Hono } from 'hono'
import { postXAmzTargetLogs20140328UntagResourceHandler } from '../routes'

export const xAmzTargetLogs20140328UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.UntagResource',
  postXAmzTargetLogs20140328UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
