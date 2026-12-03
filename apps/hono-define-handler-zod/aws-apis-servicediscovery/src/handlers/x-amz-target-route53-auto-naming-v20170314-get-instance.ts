import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314GetInstanceHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314GetInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
  postXAmzTargetRoute53AutoNamingV20170314GetInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
