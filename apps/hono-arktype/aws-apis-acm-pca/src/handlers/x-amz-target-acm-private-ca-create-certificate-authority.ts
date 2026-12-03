import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateCertificateAuthorityRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaCreateCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority',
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
      'x-amz-target': "'ACMPrivateCA.CreateCertificateAuthority'",
    }),
  ),
  sValidator('json', CreateCertificateAuthorityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
