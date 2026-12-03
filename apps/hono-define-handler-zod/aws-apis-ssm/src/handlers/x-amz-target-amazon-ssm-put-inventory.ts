import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMPutInventoryHandler } from '../routes'

export const xAmzTargetAmazonSsmPutInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutInventory',
  postXAmzTargetAmazonSSMPutInventoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
