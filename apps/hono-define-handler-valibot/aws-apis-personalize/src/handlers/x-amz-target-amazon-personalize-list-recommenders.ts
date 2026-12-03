import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListRecommendersHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListRecommendersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListRecommenders',
  postXAmzTargetAmazonPersonalizeListRecommendersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
