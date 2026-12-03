import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416ListLogSubscriptionsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416ListLogSubscriptionsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions',
  postXAmzTargetDirectoryService20150416ListLogSubscriptionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
