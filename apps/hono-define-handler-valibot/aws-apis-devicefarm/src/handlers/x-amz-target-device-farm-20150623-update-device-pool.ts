import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UpdateDevicePoolHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UpdateDevicePoolHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateDevicePool',
  postXAmzTargetDeviceFarm20150623UpdateDevicePoolHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
