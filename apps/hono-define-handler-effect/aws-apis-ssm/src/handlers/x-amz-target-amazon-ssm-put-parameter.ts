import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMPutParameterHandler } from '../routes'

export const xAmzTargetAmazonSsmPutParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutParameter',
  postXAmzTargetAmazonSSMPutParameterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
