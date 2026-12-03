import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerRequestCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerRequestCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.RequestCertificate',
  postXAmzTargetCertificateManagerRequestCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
