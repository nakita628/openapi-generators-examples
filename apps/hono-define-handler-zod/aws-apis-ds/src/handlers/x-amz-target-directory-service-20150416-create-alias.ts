import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CreateAliasHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateAlias',
  postXAmzTargetDirectoryService20150416CreateAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
