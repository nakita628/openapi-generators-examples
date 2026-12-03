import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314UntagResourceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource',
  postXAmzTargetRoute53AutoNamingV20170314UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
