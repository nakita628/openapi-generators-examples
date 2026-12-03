import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DisableRadiusHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DisableRadiusHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DisableRadius',
  postXAmzTargetDirectoryService20150416DisableRadiusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
