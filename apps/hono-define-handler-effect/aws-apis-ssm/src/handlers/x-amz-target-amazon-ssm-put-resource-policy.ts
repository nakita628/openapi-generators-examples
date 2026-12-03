import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMPutResourcePolicyHandler } from '../routes'

export const xAmzTargetAmazonSsmPutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutResourcePolicy',
  postXAmzTargetAmazonSSMPutResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
