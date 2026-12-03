import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeConnectionsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeConnections',
  postXAmzTargetAmazonDMSv20160101DescribeConnectionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
