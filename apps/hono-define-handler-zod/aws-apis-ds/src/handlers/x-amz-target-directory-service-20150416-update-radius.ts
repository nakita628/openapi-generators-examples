import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416UpdateRadiusHandler } from '../routes'

export const xAmzTargetDirectoryService20150416UpdateRadiusHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UpdateRadius',
  postXAmzTargetDirectoryService20150416UpdateRadiusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
