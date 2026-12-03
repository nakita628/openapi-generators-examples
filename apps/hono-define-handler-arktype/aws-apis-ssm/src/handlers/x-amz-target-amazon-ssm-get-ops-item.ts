import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetOpsItemHandler } from '../routes'

export const xAmzTargetAmazonSsmGetOpsItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetOpsItem',
  postXAmzTargetAmazonSSMGetOpsItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
