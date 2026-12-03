import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeEventSubscriptionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions',
  postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
