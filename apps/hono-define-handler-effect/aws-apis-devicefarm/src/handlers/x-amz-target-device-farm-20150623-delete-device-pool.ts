import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteDevicePoolHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteDevicePoolHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteDevicePool',
  postXAmzTargetDeviceFarm20150623DeleteDevicePoolHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
