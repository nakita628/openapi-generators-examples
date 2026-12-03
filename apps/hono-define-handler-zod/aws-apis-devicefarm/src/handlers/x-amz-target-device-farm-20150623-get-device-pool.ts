import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetDevicePoolHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetDevicePoolHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetDevicePool',
  postXAmzTargetDeviceFarm20150623GetDevicePoolHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
