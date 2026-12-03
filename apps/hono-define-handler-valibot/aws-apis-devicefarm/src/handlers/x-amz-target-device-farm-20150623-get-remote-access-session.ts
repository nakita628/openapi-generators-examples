import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetRemoteAccessSessionHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetRemoteAccessSessionHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetRemoteAccessSession',
  postXAmzTargetDeviceFarm20150623GetRemoteAccessSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
