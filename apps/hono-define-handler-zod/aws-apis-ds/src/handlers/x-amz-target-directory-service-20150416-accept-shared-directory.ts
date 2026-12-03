import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416AcceptSharedDirectoryHandler } from '../routes'

export const xAmzTargetDirectoryService20150416AcceptSharedDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory',
  postXAmzTargetDirectoryService20150416AcceptSharedDirectoryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
