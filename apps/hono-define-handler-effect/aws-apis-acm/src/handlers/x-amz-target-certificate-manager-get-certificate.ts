import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerGetCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerGetCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.GetCertificate',
  postXAmzTargetCertificateManagerGetCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
