import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateCertificateAuthorityRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaUpdateCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority',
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
      'x-amz-target': "'ACMPrivateCA.UpdateCertificateAuthority'",
    }),
  ),
  sValidator('json', UpdateCertificateAuthorityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
