import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ModifyReplicationTaskHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
  postXAmzTargetAmazonDMSv20160101ModifyReplicationTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
