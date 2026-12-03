import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeConditionalForwardersHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeConditionalForwardersHandler =
  new Hono().post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders',
    postXAmzTargetDirectoryService20150416DescribeConditionalForwardersHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
