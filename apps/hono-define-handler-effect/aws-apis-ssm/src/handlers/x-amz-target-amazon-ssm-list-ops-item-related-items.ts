import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListOpsItemRelatedItemsHandler } from '../routes'

export const xAmzTargetAmazonSsmListOpsItemRelatedItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems',
  postXAmzTargetAmazonSSMListOpsItemRelatedItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
