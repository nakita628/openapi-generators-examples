import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101ListScheduledQueriesHandler } from '../routes'

export const xAmzTargetTimestream20181101ListScheduledQueriesHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
  postXAmzTargetTimestream20181101ListScheduledQueriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
