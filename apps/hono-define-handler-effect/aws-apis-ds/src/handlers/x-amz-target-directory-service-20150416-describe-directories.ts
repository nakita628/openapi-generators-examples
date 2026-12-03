import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeDirectoriesHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeDirectoriesHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeDirectories',
  postXAmzTargetDirectoryService20150416DescribeDirectoriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
