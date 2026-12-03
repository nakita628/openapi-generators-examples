import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreateOpsItemHandler } from '../routes'

export const xAmzTargetAmazonSsmCreateOpsItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateOpsItem',
  postXAmzTargetAmazonSSMCreateOpsItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
