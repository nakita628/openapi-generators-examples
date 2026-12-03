import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaStopQueryExecutionHandler } from '../routes'

export const xAmzTargetAmazonAthenaStopQueryExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.StopQueryExecution',
  postXAmzTargetAmazonAthenaStopQueryExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
