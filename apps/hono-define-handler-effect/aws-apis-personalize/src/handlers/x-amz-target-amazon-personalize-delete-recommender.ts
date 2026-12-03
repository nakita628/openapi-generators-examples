import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteRecommenderHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteRecommender',
  postXAmzTargetAmazonPersonalizeDeleteRecommenderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
