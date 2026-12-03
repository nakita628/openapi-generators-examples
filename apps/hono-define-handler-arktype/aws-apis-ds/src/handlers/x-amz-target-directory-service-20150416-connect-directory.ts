import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416ConnectDirectoryHandler } from '../routes'

export const xAmzTargetDirectoryService20150416ConnectDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ConnectDirectory',
  postXAmzTargetDirectoryService20150416ConnectDirectoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
