import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerImportCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerImportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ImportCertificate',
  postXAmzTargetCertificateManagerImportCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
