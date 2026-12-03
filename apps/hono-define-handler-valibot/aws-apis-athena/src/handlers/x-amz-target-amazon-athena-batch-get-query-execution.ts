import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaBatchGetQueryExecutionHandler } from '../routes'

export const xAmzTargetAmazonAthenaBatchGetQueryExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.BatchGetQueryExecution',
  postXAmzTargetAmazonAthenaBatchGetQueryExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
