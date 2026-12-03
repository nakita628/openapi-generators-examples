import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetAccountSettingsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetAccountSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetAccountSettings',
  postXAmzTargetDeviceFarm20150623GetAccountSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
