import { Hono } from 'hono'
import { postXAmzTargetTransferServiceImportSshPublicKeyHandler } from '../routes'

export const xAmzTargetTransferServiceImportSshPublicKeyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ImportSshPublicKey',
  postXAmzTargetTransferServiceImportSshPublicKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
