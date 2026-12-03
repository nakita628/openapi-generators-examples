import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeTableStatisticsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeTableStatisticsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics',
  postXAmzTargetAmazonDMSv20160101DescribeTableStatisticsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
