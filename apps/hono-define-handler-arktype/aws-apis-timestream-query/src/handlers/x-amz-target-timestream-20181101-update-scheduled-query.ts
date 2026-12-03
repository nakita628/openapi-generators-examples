import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101UpdateScheduledQueryHandler } from '../routes'

export const xAmzTargetTimestream20181101UpdateScheduledQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery',
  postXAmzTargetTimestream20181101UpdateScheduledQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
