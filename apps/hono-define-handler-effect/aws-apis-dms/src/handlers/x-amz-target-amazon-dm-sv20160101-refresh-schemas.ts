import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101RefreshSchemasHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101RefreshSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
  postXAmzTargetAmazonDMSv20160101RefreshSchemasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
