import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAUntagCertificateAuthorityHandler } from '../routes'

export const xAmzTargetAcmPrivateCaUntagCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority',
  postXAmzTargetACMPrivateCAUntagCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
