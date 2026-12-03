import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416RestoreFromSnapshotHandler } from '../routes'

export const xAmzTargetDirectoryService20150416RestoreFromSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot',
  postXAmzTargetDirectoryService20150416RestoreFromSnapshotHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
