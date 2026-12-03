import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMStartAutomationExecutionHandler } from '../routes'

export const xAmzTargetAmazonSsmStartAutomationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartAutomationExecution',
  postXAmzTargetAmazonSSMStartAutomationExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
