import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateCertificateAuthorityRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaCreateCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ACMPrivateCA.CreateCertificateAuthority'),
    }),
  ),
  sValidator('json', CreateCertificateAuthorityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
