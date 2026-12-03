import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeReplicationTasksHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTasksHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
