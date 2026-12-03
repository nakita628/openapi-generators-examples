import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101ExecuteScheduledQueryHandler } from '../routes'

export const xAmzTargetTimestream20181101ExecuteScheduledQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery',
  postXAmzTargetTimestream20181101ExecuteScheduledQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
