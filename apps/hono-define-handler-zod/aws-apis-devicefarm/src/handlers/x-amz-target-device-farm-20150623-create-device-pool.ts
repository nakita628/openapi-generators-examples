import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateDevicePoolHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateDevicePoolHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateDevicePool',
  postXAmzTargetDeviceFarm20150623CreateDevicePoolHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
