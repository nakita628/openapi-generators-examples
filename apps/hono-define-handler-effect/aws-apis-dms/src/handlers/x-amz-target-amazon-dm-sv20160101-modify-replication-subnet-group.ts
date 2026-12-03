import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
  postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
