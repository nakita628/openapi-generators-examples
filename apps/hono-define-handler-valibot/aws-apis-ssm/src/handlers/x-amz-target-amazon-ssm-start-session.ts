import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMStartSessionHandler } from '../routes'

export const xAmzTargetAmazonSsmStartSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartSession',
  postXAmzTargetAmazonSSMStartSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
