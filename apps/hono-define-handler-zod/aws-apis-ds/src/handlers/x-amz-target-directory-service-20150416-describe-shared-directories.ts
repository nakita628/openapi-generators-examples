import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeSharedDirectoriesHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeSharedDirectoriesHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories',
  postXAmzTargetDirectoryService20150416DescribeSharedDirectoriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
