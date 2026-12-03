import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UpdateDeviceInstanceHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UpdateDeviceInstanceHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateDeviceInstance',
  postXAmzTargetDeviceFarm20150623UpdateDeviceInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
