import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetInventorySchemaHandler } from '../routes'

export const xAmzTargetAmazonSsmGetInventorySchemaHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetInventorySchema',
  postXAmzTargetAmazonSSMGetInventorySchemaHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
