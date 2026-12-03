import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CreateLogSubscriptionHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CreateLogSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription',
  postXAmzTargetDirectoryService20150416CreateLogSubscriptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
