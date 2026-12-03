import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623StopRemoteAccessSessionHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623StopRemoteAccessSessionHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.StopRemoteAccessSession',
  postXAmzTargetDeviceFarm20150623StopRemoteAccessSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
