import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetDeviceInstanceHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetDeviceInstanceHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetDeviceInstance',
  postXAmzTargetDeviceFarm20150623GetDeviceInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
