import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteSshPublicKeyHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteSshPublicKeyHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteSshPublicKey',
  postXAmzTargetTransferServiceDeleteSshPublicKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
