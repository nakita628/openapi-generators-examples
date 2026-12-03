import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetConnectionStatusHandler } from '../routes'

export const xAmzTargetAmazonSsmGetConnectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
  postXAmzTargetAmazonSSMGetConnectionStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
