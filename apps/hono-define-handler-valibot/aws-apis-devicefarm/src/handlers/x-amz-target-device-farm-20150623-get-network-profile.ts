import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetNetworkProfileHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetNetworkProfile',
  postXAmzTargetDeviceFarm20150623GetNetworkProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
