import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
  postXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
