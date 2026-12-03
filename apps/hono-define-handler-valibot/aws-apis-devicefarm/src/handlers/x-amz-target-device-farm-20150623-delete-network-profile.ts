import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteNetworkProfileHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteNetworkProfile',
  postXAmzTargetDeviceFarm20150623DeleteNetworkProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
