import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateRecommenderHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateRecommender',
  postXAmzTargetAmazonPersonalizeCreateRecommenderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
