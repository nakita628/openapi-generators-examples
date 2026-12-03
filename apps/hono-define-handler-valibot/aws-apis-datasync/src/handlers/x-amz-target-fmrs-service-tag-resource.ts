import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceTagResourceHandler } from '../routes'

export const xAmzTargetFmrsServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.TagResource',
  postXAmzTargetFmrsServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
