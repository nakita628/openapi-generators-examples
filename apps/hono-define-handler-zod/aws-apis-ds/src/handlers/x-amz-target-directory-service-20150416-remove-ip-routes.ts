import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416RemoveIpRoutesHandler } from '../routes'

export const xAmzTargetDirectoryService20150416RemoveIpRoutesHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes',
  postXAmzTargetDirectoryService20150416RemoveIpRoutesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
