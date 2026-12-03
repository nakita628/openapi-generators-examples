import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623TagResourceHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.TagResource',
  postXAmzTargetDeviceFarm20150623TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
