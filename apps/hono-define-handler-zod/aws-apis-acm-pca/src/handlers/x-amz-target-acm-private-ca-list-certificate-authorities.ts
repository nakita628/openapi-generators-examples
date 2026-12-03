import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAListCertificateAuthoritiesHandler } from '../routes'

export const xAmzTargetAcmPrivateCaListCertificateAuthoritiesHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities',
  postXAmzTargetACMPrivateCAListCertificateAuthoritiesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
