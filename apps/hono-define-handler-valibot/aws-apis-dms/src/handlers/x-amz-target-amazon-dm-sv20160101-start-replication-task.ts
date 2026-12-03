import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101StartReplicationTaskHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101StartReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask',
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
