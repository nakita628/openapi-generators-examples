import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416RemoveRegionHandler } from '../routes'

export const xAmzTargetDirectoryService20150416RemoveRegionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RemoveRegion',
  postXAmzTargetDirectoryService20150416RemoveRegionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
