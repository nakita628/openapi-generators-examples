import { Hono } from 'hono'
import { postXAmzTargetTransferServiceImportHostKeyHandler } from '../routes'

export const xAmzTargetTransferServiceImportHostKeyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ImportHostKey',
  postXAmzTargetTransferServiceImportHostKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
