import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListQueryExecutionsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListQueryExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListQueryExecutions',
  postXAmzTargetAmazonAthenaListQueryExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
