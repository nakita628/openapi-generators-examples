import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListDeviceInstancesHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListDeviceInstancesHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListDeviceInstances',
  postXAmzTargetDeviceFarm20150623ListDeviceInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
