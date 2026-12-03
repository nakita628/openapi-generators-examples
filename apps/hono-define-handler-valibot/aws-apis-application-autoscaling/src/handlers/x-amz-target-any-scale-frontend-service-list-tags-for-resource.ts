import { Hono } from 'hono'
import { postXAmzTargetAnyScaleFrontendServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetAnyScaleFrontendServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AnyScaleFrontendService.ListTagsForResource',
  postXAmzTargetAnyScaleFrontendServiceListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
