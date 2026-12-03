import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCATagCertificateAuthorityHandler } from '../routes'

export const xAmzTargetAcmPrivateCaTagCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority',
  postXAmzTargetACMPrivateCATagCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
