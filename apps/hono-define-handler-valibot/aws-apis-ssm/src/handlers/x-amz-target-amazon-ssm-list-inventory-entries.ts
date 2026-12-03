import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListInventoryEntriesHandler } from '../routes'

export const xAmzTargetAmazonSsmListInventoryEntriesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListInventoryEntries',
  postXAmzTargetAmazonSSMListInventoryEntriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
