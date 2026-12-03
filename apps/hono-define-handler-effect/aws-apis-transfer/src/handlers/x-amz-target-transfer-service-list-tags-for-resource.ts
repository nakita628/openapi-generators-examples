import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetTransferServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListTagsForResource',
  postXAmzTargetTransferServiceListTagsForResourceHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
