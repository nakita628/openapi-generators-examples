import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListDevicesHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListDevicesHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListDevices',
  postXAmzTargetDeviceFarm20150623ListDevicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
