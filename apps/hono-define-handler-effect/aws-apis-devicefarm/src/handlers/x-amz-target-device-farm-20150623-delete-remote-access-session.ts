import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteRemoteAccessSession',
  postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
