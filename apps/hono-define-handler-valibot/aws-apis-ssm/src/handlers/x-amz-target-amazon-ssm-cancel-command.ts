import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCancelCommandHandler } from '../routes'

export const xAmzTargetAmazonSsmCancelCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CancelCommand',
  postXAmzTargetAmazonSSMCancelCommandHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
