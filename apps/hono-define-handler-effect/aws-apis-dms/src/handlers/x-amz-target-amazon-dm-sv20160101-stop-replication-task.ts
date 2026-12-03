import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101StopReplicationTaskHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101StopReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask',
  postXAmzTargetAmazonDMSv20160101StopReplicationTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
