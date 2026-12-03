import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListDevicePoolsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListDevicePoolsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListDevicePools',
  postXAmzTargetDeviceFarm20150623ListDevicePoolsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
