import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteSnapshotScheduleHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteSnapshotScheduleHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule',
  postXAmzTargetStorageGateway20130630DeleteSnapshotScheduleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
