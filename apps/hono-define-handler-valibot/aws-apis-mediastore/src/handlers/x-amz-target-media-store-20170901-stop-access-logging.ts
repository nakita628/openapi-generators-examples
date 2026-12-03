import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901StopAccessLoggingHandler } from '../routes'

export const xAmzTargetMediaStore20170901StopAccessLoggingHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.StopAccessLogging',
  postXAmzTargetMediaStore20170901StopAccessLoggingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
