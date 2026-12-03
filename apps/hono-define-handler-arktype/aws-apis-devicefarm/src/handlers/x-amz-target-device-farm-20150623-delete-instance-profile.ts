import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteInstanceProfileHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteInstanceProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteInstanceProfile',
  postXAmzTargetDeviceFarm20150623DeleteInstanceProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
