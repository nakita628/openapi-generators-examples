import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630UpdateVtlDeviceTypeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType',
  postXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
