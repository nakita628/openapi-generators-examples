import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateSnapshotScheduleHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateSnapshotScheduleHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule',
  postXAmzTargetStorageGateway20130630UpdateSnapshotScheduleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
