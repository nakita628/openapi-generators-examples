import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RestoreCertificateAuthorityRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaRestoreCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority',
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
      'x-amz-target': "'ACMPrivateCA.RestoreCertificateAuthority'",
    }),
  ),
  sValidator('json', RestoreCertificateAuthorityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
