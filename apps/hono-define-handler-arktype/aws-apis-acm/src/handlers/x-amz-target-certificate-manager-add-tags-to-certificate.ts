import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerAddTagsToCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerAddTagsToCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.AddTagsToCertificate',
  postXAmzTargetCertificateManagerAddTagsToCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
