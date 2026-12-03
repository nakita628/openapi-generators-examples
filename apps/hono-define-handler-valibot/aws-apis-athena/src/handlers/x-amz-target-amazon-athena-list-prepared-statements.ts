import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListPreparedStatementsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListPreparedStatementsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListPreparedStatements',
  postXAmzTargetAmazonAthenaListPreparedStatementsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
