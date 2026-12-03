import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314GetServiceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314GetServiceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
  postXAmzTargetRoute53AutoNamingV20170314GetServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
