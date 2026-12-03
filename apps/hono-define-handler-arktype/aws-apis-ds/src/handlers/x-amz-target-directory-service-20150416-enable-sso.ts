import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416EnableSsoHandler } from '../routes'

export const xAmzTargetDirectoryService20150416EnableSsoHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableSso',
  postXAmzTargetDirectoryService20150416EnableSsoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
