import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeRecommenderHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeRecommender',
  postXAmzTargetAmazonPersonalizeDescribeRecommenderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
