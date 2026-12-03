import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeSchemasHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
  postXAmzTargetAmazonDMSv20160101DescribeSchemasHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
