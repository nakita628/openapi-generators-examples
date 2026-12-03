import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CancelSchemaExtensionHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CancelSchemaExtensionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension',
  postXAmzTargetDirectoryService20150416CancelSchemaExtensionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
