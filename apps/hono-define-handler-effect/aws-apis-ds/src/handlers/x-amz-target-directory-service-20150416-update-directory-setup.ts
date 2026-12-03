import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416UpdateDirectorySetupHandler } from '../routes'

export const xAmzTargetDirectoryService20150416UpdateDirectorySetupHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup',
  postXAmzTargetDirectoryService20150416UpdateDirectorySetupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
