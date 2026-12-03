import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ReloadTablesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ReloadTablesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ReloadTables',
  postXAmzTargetAmazonDMSv20160101ReloadTablesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
