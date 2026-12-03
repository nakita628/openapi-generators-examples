import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAUpdateCertificateAuthorityHandler } from '../routes'

export const xAmzTargetAcmPrivateCaUpdateCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority',
  postXAmzTargetACMPrivateCAUpdateCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
