import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteCertificateHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteCertificateHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteCertificate',
  postXAmzTargetTransferServiceDeleteCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
