import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListTagsForResourceHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTagsForResource',
  postXAmzTargetDeviceFarm20150623ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
