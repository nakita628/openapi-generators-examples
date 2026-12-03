import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetInstanceProfileHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetInstanceProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetInstanceProfile',
  postXAmzTargetDeviceFarm20150623GetInstanceProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
