import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateOpsItemHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateOpsItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateOpsItem',
  postXAmzTargetAmazonSSMUpdateOpsItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
