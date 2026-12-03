import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416RejectSharedDirectoryHandler } from '../routes'

export const xAmzTargetDirectoryService20150416RejectSharedDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory',
  postXAmzTargetDirectoryService20150416RejectSharedDirectoryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
