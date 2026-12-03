import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314TagResourceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.TagResource',
  postXAmzTargetRoute53AutoNamingV20170314TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
