import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMStopAutomationExecutionHandler } from '../routes'

export const xAmzTargetAmazonSsmStopAutomationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StopAutomationExecution',
  postXAmzTargetAmazonSSMStopAutomationExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
