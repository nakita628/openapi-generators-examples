import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetParameterHandler } from '../routes'

export const xAmzTargetAmazonSsmGetParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameter',
  postXAmzTargetAmazonSSMGetParameterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
