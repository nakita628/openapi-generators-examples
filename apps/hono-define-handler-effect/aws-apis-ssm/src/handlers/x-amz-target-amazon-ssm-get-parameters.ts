import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetParametersHandler } from '../routes'

export const xAmzTargetAmazonSsmGetParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameters',
  postXAmzTargetAmazonSSMGetParametersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
