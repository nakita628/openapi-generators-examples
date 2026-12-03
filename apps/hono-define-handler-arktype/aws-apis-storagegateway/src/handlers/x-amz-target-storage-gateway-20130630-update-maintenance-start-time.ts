import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime',
  postXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
