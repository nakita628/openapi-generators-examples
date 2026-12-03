import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceUntagResourceHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.UntagResource',
  postXAmzTargetAnyScaleFrontendServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
