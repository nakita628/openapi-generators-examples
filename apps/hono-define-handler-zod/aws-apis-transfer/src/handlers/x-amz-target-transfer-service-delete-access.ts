import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteAccessHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteAccessHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteAccess',
  postXAmzTargetTransferServiceDeleteAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
