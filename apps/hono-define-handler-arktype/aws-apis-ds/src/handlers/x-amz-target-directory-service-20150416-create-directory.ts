import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CreateDirectoryHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CreateDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateDirectory',
  postXAmzTargetDirectoryService20150416CreateDirectoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
