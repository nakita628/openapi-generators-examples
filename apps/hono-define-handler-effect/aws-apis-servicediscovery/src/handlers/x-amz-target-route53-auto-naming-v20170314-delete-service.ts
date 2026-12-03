import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314DeleteServiceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314DeleteServiceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService',
  postXAmzTargetRoute53AutoNamingV20170314DeleteServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
