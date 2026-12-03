import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314UpdateServiceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314UpdateServiceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService',
  postXAmzTargetRoute53AutoNamingV20170314UpdateServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
