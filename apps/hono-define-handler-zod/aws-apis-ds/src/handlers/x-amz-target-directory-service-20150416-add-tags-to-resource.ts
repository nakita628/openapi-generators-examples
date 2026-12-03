import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416AddTagsToResourceHandler } from '../routes'

export const xAmzTargetDirectoryService20150416AddTagsToResourceHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.AddTagsToResource',
  postXAmzTargetDirectoryService20150416AddTagsToResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
