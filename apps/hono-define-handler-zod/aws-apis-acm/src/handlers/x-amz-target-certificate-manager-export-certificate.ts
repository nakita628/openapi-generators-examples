import { Hono } from 'hono'
import { postXAmzTargetCertificateManagerExportCertificateHandler } from '../routes'

export const xAmzTargetCertificateManagerExportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ExportCertificate',
  postXAmzTargetCertificateManagerExportCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
