import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeRecommendationsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeRecommendationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations',
  postXAmzTargetAmazonDMSv20160101DescribeRecommendationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
