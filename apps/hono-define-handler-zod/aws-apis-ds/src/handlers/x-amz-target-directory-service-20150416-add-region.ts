import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416AddRegionHandler } from '../routes'

export const xAmzTargetDirectoryService20150416AddRegionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.AddRegion',
  postXAmzTargetDirectoryService20150416AddRegionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
