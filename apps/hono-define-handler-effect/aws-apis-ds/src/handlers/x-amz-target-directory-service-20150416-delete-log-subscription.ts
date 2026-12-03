import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DeleteLogSubscriptionHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DeleteLogSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription',
  postXAmzTargetDirectoryService20150416DeleteLogSubscriptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
