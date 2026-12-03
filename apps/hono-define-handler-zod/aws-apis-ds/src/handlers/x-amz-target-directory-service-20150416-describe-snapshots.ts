import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeSnapshotsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots',
  postXAmzTargetDirectoryService20150416DescribeSnapshotsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
