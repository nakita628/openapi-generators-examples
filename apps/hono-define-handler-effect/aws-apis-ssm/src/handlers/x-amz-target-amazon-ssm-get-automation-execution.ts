import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetAutomationExecutionHandler } from '../routes'

export const xAmzTargetAmazonSsmGetAutomationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetAutomationExecution',
  postXAmzTargetAmazonSSMGetAutomationExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
