import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteCertificateAuthorityRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaDeleteCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.DeleteCertificateAuthority'",
    }),
  ),
  sValidator('json', DeleteCertificateAuthorityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
