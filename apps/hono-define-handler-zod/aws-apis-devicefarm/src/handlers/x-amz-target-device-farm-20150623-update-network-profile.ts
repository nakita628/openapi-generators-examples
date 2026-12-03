import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UpdateNetworkProfileHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UpdateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateNetworkProfile',
  postXAmzTargetDeviceFarm20150623UpdateNetworkProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
