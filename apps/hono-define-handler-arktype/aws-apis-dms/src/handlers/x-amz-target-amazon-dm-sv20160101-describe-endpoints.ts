import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeEndpointsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
  postXAmzTargetAmazonDMSv20160101DescribeEndpointsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
