import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteServerHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteServerHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteServer',
  postXAmzTargetTransferServiceDeleteServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
