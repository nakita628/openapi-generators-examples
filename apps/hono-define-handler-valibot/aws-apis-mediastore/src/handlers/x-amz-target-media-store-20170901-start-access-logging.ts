import { Hono } from 'hono'
import { postXAmzTargetMediaStore20170901StartAccessLoggingHandler } from '../routes'

export const xAmzTargetMediaStore20170901StartAccessLoggingHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
  postXAmzTargetMediaStore20170901StartAccessLoggingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
