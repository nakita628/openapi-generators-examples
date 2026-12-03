import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMAssociateOpsItemRelatedItemHandler } from '../routes'

export const xAmzTargetAmazonSsmAssociateOpsItemRelatedItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem',
  postXAmzTargetAmazonSSMAssociateOpsItemRelatedItemHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
