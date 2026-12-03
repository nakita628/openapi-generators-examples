import { Hono } from 'hono'
import { postXAmzTargetTransferServiceImportCertificateHandler } from '../routes'

export const xAmzTargetTransferServiceImportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ImportCertificate',
  postXAmzTargetTransferServiceImportCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
