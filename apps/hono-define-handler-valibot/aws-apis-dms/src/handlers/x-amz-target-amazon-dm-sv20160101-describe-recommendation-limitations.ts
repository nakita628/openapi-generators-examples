import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeRecommendationLimitationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
  postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
