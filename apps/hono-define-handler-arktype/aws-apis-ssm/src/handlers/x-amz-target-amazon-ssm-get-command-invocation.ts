import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetCommandInvocationHandler } from '../routes'

export const xAmzTargetAmazonSsmGetCommandInvocationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetCommandInvocation',
  postXAmzTargetAmazonSSMGetCommandInvocationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
