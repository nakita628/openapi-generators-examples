import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416RegisterEventTopicHandler } from '../routes'

export const xAmzTargetDirectoryService20150416RegisterEventTopicHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic',
  postXAmzTargetDirectoryService20150416RegisterEventTopicHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
