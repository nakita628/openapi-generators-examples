import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetFmrsServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.ListTagsForResource',
  postXAmzTargetFmrsServiceListTagsForResourceHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
