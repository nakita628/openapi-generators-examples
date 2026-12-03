import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101CreateReplicationInstanceHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101CreateReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
  postXAmzTargetAmazonDMSv20160101CreateReplicationInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
