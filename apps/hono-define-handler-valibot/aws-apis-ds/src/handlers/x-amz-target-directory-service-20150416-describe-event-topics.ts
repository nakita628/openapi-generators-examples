import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeEventTopicsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeEventTopicsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics',
  postXAmzTargetDirectoryService20150416DescribeEventTopicsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
