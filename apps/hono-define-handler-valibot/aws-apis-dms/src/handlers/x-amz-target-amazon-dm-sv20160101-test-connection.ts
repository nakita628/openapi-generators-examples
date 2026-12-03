import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101TestConnectionHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101TestConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.TestConnection',
  postXAmzTargetAmazonDMSv20160101TestConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
