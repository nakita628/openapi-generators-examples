import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteHostKeyHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteHostKeyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteHostKey',
  postXAmzTargetTransferServiceDeleteHostKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
