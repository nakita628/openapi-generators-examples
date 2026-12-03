import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceTagResourceHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.TagResource',
  postXAmzTargetAnyScaleFrontendServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
