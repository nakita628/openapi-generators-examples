import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteInventoryHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteInventory',
  postXAmzTargetAmazonSSMDeleteInventoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
