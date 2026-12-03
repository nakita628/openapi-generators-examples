import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeOrderableReplicationInstancesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
