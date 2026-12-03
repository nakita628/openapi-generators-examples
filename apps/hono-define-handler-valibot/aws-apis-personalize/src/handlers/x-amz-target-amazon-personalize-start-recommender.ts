import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeStartRecommenderHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeStartRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.StartRecommender',
  postXAmzTargetAmazonPersonalizeStartRecommenderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
