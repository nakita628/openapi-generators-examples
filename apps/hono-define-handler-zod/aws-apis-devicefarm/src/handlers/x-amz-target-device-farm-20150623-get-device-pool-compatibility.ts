import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetDevicePoolCompatibility',
  postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
