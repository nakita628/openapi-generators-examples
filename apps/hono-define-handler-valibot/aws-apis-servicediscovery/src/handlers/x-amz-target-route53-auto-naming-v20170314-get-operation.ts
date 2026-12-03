import { Hono } from 'hono'
import { postXAmzTargetRoute53AutoNamingV20170314GetOperationHandler } from '../routes'

export const xAmzTargetRoute53AutoNamingV20170314GetOperationHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation',
  postXAmzTargetRoute53AutoNamingV20170314GetOperationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
