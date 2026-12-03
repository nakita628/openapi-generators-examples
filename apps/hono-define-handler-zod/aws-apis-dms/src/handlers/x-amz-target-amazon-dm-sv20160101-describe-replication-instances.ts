import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationInstancesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
