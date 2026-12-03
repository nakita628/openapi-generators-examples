import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateHandler } from '../routes'

export const xAmzTargetAcmPrivateCaGetCertificateAuthorityCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
  postXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
