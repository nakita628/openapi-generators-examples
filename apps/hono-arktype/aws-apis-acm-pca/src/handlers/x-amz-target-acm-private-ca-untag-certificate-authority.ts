import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UntagCertificateAuthorityRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaUntagCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority',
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
      'x-amz-target': "'ACMPrivateCA.UntagCertificateAuthority'",
    }),
  ),
  sValidator('json', UntagCertificateAuthorityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
