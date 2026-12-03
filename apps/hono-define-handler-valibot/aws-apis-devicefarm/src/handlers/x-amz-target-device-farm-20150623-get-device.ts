import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetDeviceHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetDevice',
  postXAmzTargetDeviceFarm20150623GetDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
