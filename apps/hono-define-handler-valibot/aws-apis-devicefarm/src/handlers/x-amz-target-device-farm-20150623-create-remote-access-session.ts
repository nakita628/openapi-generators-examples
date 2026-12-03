import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateRemoteAccessSessionHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateRemoteAccessSessionHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateRemoteAccessSession',
  postXAmzTargetDeviceFarm20150623CreateRemoteAccessSessionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
