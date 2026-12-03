import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUpdateHostKeyHandler } from '../routes'

export const xAmzTargetTransferServiceUpdateHostKeyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateHostKey',
  postXAmzTargetTransferServiceUpdateHostKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
