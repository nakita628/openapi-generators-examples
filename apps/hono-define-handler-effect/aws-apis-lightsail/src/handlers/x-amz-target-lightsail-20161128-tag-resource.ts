import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128TagResourceHandler } from '../routes'

export const xAmzTargetLightsail20161128TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.TagResource',
  postXAmzTargetLightsail20161128TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
