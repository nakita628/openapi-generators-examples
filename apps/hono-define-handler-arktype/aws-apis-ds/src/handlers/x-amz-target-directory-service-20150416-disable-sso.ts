import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DisableSsoHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DisableSsoHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DisableSso',
  postXAmzTargetDirectoryService20150416DisableSsoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
