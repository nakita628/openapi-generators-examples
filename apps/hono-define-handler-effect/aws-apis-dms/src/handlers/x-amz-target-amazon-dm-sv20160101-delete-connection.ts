import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteConnectionHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteConnection',
  postXAmzTargetAmazonDMSv20160101DeleteConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
