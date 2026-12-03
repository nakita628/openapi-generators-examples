import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaStartCalculationExecutionHandler } from '../routes'

export const xAmzTargetAmazonAthenaStartCalculationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.StartCalculationExecution',
  postXAmzTargetAmazonAthenaStartCalculationExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
