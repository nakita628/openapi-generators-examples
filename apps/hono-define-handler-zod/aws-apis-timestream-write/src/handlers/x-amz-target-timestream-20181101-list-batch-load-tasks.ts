import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101ListBatchLoadTasksHandler } from '../routes'

export const xAmzTargetTimestream20181101ListBatchLoadTasksHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks',
  postXAmzTargetTimestream20181101ListBatchLoadTasksHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
