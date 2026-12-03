import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceUntagResourceHandler } from '../routes'

export const xAmzTargetFmrsServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UntagResource',
  postXAmzTargetFmrsServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
