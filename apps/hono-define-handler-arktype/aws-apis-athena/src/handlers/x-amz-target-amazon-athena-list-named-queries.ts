import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListNamedQueriesHandler } from '../routes'

export const xAmzTargetAmazonAthenaListNamedQueriesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListNamedQueries',
  postXAmzTargetAmazonAthenaListNamedQueriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
