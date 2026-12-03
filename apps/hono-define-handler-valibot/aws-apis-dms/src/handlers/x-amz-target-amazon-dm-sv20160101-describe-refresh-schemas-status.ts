import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeRefreshSchemasStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
  postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
