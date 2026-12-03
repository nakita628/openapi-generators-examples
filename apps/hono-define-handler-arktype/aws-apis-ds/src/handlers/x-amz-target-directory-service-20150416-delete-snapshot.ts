import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DeleteSnapshotHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DeleteSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot',
  postXAmzTargetDirectoryService20150416DeleteSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
