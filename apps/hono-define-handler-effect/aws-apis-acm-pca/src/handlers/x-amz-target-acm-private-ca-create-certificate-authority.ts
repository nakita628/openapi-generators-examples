import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCACreateCertificateAuthorityHandler } from '../routes'

export const xAmzTargetAcmPrivateCaCreateCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority',
  postXAmzTargetACMPrivateCACreateCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
