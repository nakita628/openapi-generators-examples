import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateInstanceProfileHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateInstanceProfileHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateInstanceProfile',
  postXAmzTargetDeviceFarm20150623CreateInstanceProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
