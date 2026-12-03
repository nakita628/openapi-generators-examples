import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.InstallToRemoteAccessSession',
  postXAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
