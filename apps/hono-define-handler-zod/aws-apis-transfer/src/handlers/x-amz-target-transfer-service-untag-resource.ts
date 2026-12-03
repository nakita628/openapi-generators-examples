import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUntagResourceHandler } from '../routes'

export const xAmzTargetTransferServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UntagResource',
  postXAmzTargetTransferServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
