import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerDeleteCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerDeleteCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.DeleteCertificate',
  postXAmzTargetCertificateManagerDeleteCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
