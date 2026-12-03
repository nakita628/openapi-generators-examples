import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101MoveReplicationTaskHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101MoveReplicationTaskHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask',
  postXAmzTargetAmazonDMSv20160101MoveReplicationTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
