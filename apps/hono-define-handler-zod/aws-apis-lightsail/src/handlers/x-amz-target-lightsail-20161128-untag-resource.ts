import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UntagResourceHandler } from '../routes'

export const xAmzTargetLightsail20161128UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UntagResource',
  postXAmzTargetLightsail20161128UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
