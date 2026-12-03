import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListSessionsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListSessionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListSessions',
  postXAmzTargetAmazonAthenaListSessionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
