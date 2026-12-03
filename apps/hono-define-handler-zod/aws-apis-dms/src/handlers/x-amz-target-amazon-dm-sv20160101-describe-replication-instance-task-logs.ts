import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationInstanceTaskLogsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
