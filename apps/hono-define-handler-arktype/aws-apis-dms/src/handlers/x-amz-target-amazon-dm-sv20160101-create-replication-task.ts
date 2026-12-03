import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101CreateReplicationTaskHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101CreateReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask',
  postXAmzTargetAmazonDMSv20160101CreateReplicationTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
