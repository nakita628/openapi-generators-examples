import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416UnshareDirectoryHandler } from '../routes'

export const xAmzTargetDirectoryService20150416UnshareDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UnshareDirectory',
  postXAmzTargetDirectoryService20150416UnshareDirectoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
