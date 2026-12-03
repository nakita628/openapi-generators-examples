import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetCalculationExecutionCodeHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetCalculationExecutionCodeHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode',
  postXAmzTargetAmazonAthenaGetCalculationExecutionCodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
