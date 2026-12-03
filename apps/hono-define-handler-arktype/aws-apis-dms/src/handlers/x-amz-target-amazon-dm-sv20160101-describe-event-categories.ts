import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeEventCategoriesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeEventCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
  postXAmzTargetAmazonDMSv20160101DescribeEventCategoriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
