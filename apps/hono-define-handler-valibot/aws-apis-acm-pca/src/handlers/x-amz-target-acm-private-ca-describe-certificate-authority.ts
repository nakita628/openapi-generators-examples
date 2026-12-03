import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCADescribeCertificateAuthorityHandler } from '../routes'

export const xAmzTargetAcmPrivateCaDescribeCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority',
  postXAmzTargetACMPrivateCADescribeCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
