import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeRegionsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeRegionsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeRegions',
  postXAmzTargetDirectoryService20150416DescribeRegionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
