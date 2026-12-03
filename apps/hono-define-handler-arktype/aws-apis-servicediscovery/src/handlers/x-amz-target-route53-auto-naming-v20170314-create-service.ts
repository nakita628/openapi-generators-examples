import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314CreateServiceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314CreateServiceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateService',
  postXAmzTargetRoute53AutoNamingV20170314CreateServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
