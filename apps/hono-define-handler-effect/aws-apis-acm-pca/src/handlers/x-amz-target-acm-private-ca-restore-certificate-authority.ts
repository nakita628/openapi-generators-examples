import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCARestoreCertificateAuthorityHandler } from '../routes'

export const xAmzTargetAcmPrivateCaRestoreCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority',
  postXAmzTargetACMPrivateCARestoreCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
