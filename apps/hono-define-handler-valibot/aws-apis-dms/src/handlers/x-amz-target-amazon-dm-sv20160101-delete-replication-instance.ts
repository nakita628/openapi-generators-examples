import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance',
  postXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
