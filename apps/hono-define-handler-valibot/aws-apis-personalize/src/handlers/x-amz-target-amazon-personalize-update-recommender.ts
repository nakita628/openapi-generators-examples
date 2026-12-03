import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeUpdateRecommenderHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeUpdateRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.UpdateRecommender',
  postXAmzTargetAmazonPersonalizeUpdateRecommenderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
