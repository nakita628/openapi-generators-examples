import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UpdateInstanceProfileHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UpdateInstanceProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateInstanceProfile',
  postXAmzTargetDeviceFarm20150623UpdateInstanceProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
