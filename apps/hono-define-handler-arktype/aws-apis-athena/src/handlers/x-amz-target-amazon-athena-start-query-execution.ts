import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaStartQueryExecutionHandler } from '../routes'

export const xAmzTargetAmazonAthenaStartQueryExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.StartQueryExecution',
  postXAmzTargetAmazonAthenaStartQueryExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
