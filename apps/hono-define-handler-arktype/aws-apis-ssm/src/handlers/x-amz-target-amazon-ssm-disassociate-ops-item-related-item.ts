import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemHandler } from '../routes'

export const xAmzTargetAmazonSsmDisassociateOpsItemRelatedItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
  postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
