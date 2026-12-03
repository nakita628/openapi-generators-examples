import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeEventsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeEventsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEvents',
  postXAmzTargetAmazonDMSv20160101DescribeEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
