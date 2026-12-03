import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMStartAssociationsOnceHandler } from '../routes'

export const xAmzTargetAmazonSsmStartAssociationsOnceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
  postXAmzTargetAmazonSSMStartAssociationsOnceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
