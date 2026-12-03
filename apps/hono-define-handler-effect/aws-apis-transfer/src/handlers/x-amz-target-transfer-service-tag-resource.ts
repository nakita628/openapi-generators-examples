import { Hono } from 'hono'
import { postXAmzTargetTransferServiceTagResourceHandler } from '../routes'

export const xAmzTargetTransferServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.TagResource',
  postXAmzTargetTransferServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
