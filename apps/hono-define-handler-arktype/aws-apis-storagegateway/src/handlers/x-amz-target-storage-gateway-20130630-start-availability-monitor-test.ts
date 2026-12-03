import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestHandler } from '../routes'

export const xAmzTargetStorageGateway20130630StartAvailabilityMonitorTestHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest',
  postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
