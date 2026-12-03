import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UntagResourceHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UntagResource',
  postXAmzTargetDeviceFarm20150623UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
