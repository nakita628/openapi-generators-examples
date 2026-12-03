import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMTerminateSessionHandler } from '../routes'

export const xAmzTargetAmazonSsmTerminateSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.TerminateSession',
  postXAmzTargetAmazonSSMTerminateSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
