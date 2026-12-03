import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DeleteConditionalForwarderHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DeleteConditionalForwarderHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder',
  postXAmzTargetDirectoryService20150416DeleteConditionalForwarderHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
