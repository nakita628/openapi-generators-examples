import { Hono } from 'hono'
import { postXAmzTargetTransferServiceCreateAccessHandler } from '../routes'

export const xAmzTargetTransferServiceCreateAccessHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateAccess',
  postXAmzTargetTransferServiceCreateAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
