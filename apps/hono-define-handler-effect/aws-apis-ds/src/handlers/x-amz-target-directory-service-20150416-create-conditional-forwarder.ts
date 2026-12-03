import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CreateConditionalForwarderHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CreateConditionalForwarderHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder',
  postXAmzTargetDirectoryService20150416CreateConditionalForwarderHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
