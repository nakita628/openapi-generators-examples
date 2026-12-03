import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416EnableRadiusHandler } from '../routes'

export const xAmzTargetDirectoryService20150416EnableRadiusHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableRadius',
  postXAmzTargetDirectoryService20150416EnableRadiusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
