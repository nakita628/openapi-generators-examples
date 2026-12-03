import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416ListTagsForResourceHandler } from '../routes'

export const xAmzTargetDirectoryService20150416ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ListTagsForResource',
  postXAmzTargetDirectoryService20150416ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
