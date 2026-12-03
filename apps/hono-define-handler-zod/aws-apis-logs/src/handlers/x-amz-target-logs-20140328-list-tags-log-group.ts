import { Hono } from 'hono'
import { postXAmzTargetLogs20140328ListTagsLogGroupHandler } from '../routes'

export const xAmzTargetLogs20140328ListTagsLogGroupHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.ListTagsLogGroup',
  postXAmzTargetLogs20140328ListTagsLogGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
