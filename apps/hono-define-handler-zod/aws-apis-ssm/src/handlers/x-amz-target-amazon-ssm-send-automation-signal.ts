import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMSendAutomationSignalHandler } from '../routes'

export const xAmzTargetAmazonSsmSendAutomationSignalHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.SendAutomationSignal',
  postXAmzTargetAmazonSSMSendAutomationSignalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
