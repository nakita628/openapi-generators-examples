import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask',
  postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
