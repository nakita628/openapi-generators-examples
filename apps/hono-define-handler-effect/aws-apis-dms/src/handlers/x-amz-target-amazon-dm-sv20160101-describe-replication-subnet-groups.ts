import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationSubnetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
  postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
