import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetPreparedStatementHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetPreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetPreparedStatement',
  postXAmzTargetAmazonAthenaGetPreparedStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
