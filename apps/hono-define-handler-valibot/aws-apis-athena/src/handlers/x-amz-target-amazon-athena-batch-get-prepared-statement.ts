import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaBatchGetPreparedStatementHandler } from '../routes'

export const xAmzTargetAmazonAthenaBatchGetPreparedStatementHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement',
  postXAmzTargetAmazonAthenaBatchGetPreparedStatementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
