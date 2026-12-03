import { Hono } from 'hono'
import { postXAmzTargetTransferServiceStartFileTransferHandler } from '../routes'

export const xAmzTargetTransferServiceStartFileTransferHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.StartFileTransfer',
  postXAmzTargetTransferServiceStartFileTransferHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
