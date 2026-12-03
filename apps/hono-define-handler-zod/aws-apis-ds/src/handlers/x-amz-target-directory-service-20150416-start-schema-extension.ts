import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416StartSchemaExtensionHandler } from '../routes'

export const xAmzTargetDirectoryService20150416StartSchemaExtensionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension',
  postXAmzTargetDirectoryService20150416StartSchemaExtensionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
