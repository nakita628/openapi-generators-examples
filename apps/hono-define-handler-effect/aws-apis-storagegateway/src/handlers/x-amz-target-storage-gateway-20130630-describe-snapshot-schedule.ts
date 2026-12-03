import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeSnapshotScheduleHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeSnapshotScheduleHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule',
  postXAmzTargetStorageGateway20130630DescribeSnapshotScheduleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
