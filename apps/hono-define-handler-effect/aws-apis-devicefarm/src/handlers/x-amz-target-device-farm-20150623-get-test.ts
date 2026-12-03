import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetTestHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetTestHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetTest',
  postXAmzTargetDeviceFarm20150623GetTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
