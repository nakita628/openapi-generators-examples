import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.ListTagsForResource',
  postXAmzTargetSpencerFrontendServiceListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
