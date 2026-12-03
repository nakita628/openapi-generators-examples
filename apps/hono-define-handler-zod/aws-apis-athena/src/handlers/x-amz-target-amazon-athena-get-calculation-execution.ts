import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetCalculationExecutionHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetCalculationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCalculationExecution',
  postXAmzTargetAmazonAthenaGetCalculationExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
