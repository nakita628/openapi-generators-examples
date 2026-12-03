import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListDatabasesHandler } from '../routes'

export const xAmzTargetAmazonAthenaListDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListDatabases',
  postXAmzTargetAmazonAthenaListDatabasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
