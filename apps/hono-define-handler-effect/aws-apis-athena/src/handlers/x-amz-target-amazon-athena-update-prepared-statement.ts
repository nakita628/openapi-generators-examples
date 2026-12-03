import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaUpdatePreparedStatementHandler } from '../routes'

export const xAmzTargetAmazonAthenaUpdatePreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
  postXAmzTargetAmazonAthenaUpdatePreparedStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
