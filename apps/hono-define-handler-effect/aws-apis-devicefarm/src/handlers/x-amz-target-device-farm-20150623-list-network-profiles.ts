import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListNetworkProfilesHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListNetworkProfilesHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListNetworkProfiles',
  postXAmzTargetDeviceFarm20150623ListNetworkProfilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
