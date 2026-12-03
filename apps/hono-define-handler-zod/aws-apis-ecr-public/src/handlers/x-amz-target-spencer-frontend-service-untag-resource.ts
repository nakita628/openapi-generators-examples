import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceUntagResourceHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.UntagResource',
  postXAmzTargetSpencerFrontendServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
