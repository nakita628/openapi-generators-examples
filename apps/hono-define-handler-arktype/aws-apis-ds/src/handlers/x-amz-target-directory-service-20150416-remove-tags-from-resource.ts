import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416RemoveTagsFromResourceHandler } from '../routes'

export const xAmzTargetDirectoryService20150416RemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource',
  postXAmzTargetDirectoryService20150416RemoveTagsFromResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
