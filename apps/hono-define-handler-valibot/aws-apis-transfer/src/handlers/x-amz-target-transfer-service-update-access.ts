import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUpdateAccessHandler } from '../routes'

export const xAmzTargetTransferServiceUpdateAccessHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateAccess',
  postXAmzTargetTransferServiceUpdateAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
