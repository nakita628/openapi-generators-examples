import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101CreateReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
  postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
