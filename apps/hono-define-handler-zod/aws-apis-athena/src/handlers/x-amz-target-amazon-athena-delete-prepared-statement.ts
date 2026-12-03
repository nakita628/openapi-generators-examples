import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaDeletePreparedStatementHandler } from '../routes'

export const xAmzTargetAmazonAthenaDeletePreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeletePreparedStatement',
  postXAmzTargetAmazonAthenaDeletePreparedStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
