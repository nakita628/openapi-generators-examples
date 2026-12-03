import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CreateSnapshotHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CreateSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateSnapshot',
  postXAmzTargetDirectoryService20150416CreateSnapshotHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
