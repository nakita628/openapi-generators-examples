import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMSendCommandHandler } from '../routes'

export const xAmzTargetAmazonSsmSendCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.SendCommand',
  postXAmzTargetAmazonSSMSendCommandHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
