import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416ShareDirectoryHandler } from '../routes'

export const xAmzTargetDirectoryService20150416ShareDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ShareDirectory',
  postXAmzTargetDirectoryService20150416ShareDirectoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
