import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceTagResourceHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.TagResource',
  postXAmzTargetSpencerFrontendServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
