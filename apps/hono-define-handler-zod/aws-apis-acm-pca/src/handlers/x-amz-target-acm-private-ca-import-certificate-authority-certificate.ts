import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateHandler } from '../routes'

export const xAmzTargetAcmPrivateCaImportCertificateAuthorityCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate',
  postXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
