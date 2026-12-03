import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeTrustsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeTrustsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeTrusts',
  postXAmzTargetDirectoryService20150416DescribeTrustsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
