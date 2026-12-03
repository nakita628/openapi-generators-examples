import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListRemoteAccessSessionsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListRemoteAccessSessionsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListRemoteAccessSessions',
  postXAmzTargetDeviceFarm20150623ListRemoteAccessSessionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
