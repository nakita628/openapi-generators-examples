import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416GetSnapshotLimitsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416GetSnapshotLimitsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits',
  postXAmzTargetDirectoryService20150416GetSnapshotLimitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
