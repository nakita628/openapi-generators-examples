import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagCertificateAuthorityRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaTagCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority',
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
      'x-amz-target': "'ACMPrivateCA.TagCertificateAuthority'",
    }),
  ),
  sValidator('json', TagCertificateAuthorityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
