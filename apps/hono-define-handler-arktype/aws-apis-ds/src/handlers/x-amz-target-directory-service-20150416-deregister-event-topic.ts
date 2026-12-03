import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DeregisterEventTopicHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DeregisterEventTopicHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic',
  postXAmzTargetDirectoryService20150416DeregisterEventTopicHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
