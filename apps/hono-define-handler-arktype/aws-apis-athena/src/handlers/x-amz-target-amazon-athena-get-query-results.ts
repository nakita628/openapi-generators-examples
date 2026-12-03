import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetQueryResultsHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetQueryResultsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetQueryResults',
  postXAmzTargetAmazonAthenaGetQueryResultsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
