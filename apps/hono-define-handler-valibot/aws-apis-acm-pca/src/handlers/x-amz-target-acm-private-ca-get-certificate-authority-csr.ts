import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAGetCertificateAuthorityCsrHandler } from '../routes'

export const xAmzTargetAcmPrivateCaGetCertificateAuthorityCsrHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr',
  postXAmzTargetACMPrivateCAGetCertificateAuthorityCsrHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
