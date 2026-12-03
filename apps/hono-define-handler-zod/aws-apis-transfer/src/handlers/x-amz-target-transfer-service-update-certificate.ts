import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUpdateCertificateHandler } from '../routes'

export const xAmzTargetTransferServiceUpdateCertificateHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateCertificate',
  postXAmzTargetTransferServiceUpdateCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
