import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUpdateServerHandler } from '../routes'

export const xAmzTargetTransferServiceUpdateServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateServer',
  postXAmzTargetTransferServiceUpdateServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
