import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteResourcePolicyHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteResourcePolicy',
  postXAmzTargetAmazonSSMDeleteResourcePolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
