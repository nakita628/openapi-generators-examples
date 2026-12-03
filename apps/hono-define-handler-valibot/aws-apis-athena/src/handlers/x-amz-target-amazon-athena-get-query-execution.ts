import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetQueryExecutionHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetQueryExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetQueryExecution',
  postXAmzTargetAmazonAthenaGetQueryExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
