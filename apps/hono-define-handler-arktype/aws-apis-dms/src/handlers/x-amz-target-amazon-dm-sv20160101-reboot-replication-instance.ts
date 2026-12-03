import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101RebootReplicationInstanceHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101RebootReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance',
  postXAmzTargetAmazonDMSv20160101RebootReplicationInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
