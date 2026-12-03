import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsHandler =
  new Hono().post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings',
    postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
