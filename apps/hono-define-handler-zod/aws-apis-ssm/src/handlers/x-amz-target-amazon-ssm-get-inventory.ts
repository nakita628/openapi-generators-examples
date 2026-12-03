import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetInventoryHandler } from '../routes'

export const xAmzTargetAmazonSsmGetInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetInventory',
  postXAmzTargetAmazonSSMGetInventoryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
