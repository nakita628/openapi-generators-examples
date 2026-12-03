import { Hono } from 'hono'
import { postXAmzTargetTransferServiceCreateServerHandler } from '../routes'

export const xAmzTargetTransferServiceCreateServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateServer',
  postXAmzTargetTransferServiceCreateServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
