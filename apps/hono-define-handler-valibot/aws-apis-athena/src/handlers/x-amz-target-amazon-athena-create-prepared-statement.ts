import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaCreatePreparedStatementHandler } from '../routes'

export const xAmzTargetAmazonAthenaCreatePreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreatePreparedStatement',
  postXAmzTargetAmazonAthenaCreatePreparedStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
