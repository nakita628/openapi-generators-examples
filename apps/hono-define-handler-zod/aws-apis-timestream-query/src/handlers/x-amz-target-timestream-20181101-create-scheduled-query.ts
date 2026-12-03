import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101CreateScheduledQueryHandler } from '../routes'

export const xAmzTargetTimestream20181101CreateScheduledQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.CreateScheduledQuery',
  postXAmzTargetTimestream20181101CreateScheduledQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
