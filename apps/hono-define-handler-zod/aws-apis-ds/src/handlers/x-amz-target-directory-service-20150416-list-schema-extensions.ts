import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416ListSchemaExtensionsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416ListSchemaExtensionsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions',
  postXAmzTargetDirectoryService20150416ListSchemaExtensionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
