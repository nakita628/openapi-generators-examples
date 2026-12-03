import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
  postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
