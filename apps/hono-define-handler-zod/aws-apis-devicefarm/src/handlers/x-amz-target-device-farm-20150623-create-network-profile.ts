import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateNetworkProfileHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateNetworkProfile',
  postXAmzTargetDeviceFarm20150623CreateNetworkProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
