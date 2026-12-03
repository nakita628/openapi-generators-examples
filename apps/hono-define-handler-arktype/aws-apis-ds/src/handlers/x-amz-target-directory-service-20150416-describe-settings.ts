import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeSettingsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeSettings',
  postXAmzTargetDirectoryService20150416DescribeSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
