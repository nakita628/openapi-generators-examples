import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCADeleteCertificateAuthorityHandler } from '../routes'

export const xAmzTargetAcmPrivateCaDeleteCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority',
  postXAmzTargetACMPrivateCADeleteCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
