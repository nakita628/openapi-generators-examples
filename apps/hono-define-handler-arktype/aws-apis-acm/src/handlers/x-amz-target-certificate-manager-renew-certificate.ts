import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerRenewCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerRenewCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.RenewCertificate',
  postXAmzTargetCertificateManagerRenewCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
