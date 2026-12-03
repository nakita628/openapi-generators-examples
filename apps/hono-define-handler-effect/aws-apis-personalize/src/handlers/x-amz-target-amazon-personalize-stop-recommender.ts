import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeStopRecommenderHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeStopRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.StopRecommender',
  postXAmzTargetAmazonPersonalizeStopRecommenderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
