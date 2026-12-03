import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime',
  postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
