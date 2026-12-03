import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101DeleteScheduledQueryHandler } from '../routes'

export const xAmzTargetTimestream20181101DeleteScheduledQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery',
  postXAmzTargetTimestream20181101DeleteScheduledQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
