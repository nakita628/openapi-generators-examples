import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DeleteDirectoryHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DeleteDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeleteDirectory',
  postXAmzTargetDirectoryService20150416DeleteDirectoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
