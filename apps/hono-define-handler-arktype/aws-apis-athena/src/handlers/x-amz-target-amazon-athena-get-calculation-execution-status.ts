import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetCalculationExecutionStatusHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetCalculationExecutionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
  postXAmzTargetAmazonAthenaGetCalculationExecutionStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
