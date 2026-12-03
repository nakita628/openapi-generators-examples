import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaStopCalculationExecutionHandler } from '../routes'

export const xAmzTargetAmazonAthenaStopCalculationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.StopCalculationExecution',
  postXAmzTargetAmazonAthenaStopCalculationExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
