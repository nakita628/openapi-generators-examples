import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeUpdateDirectoryHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeUpdateDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory',
  postXAmzTargetDirectoryService20150416DescribeUpdateDirectoryHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
