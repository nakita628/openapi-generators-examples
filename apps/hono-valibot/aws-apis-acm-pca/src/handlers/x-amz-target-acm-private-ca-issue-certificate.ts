import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IssueCertificateRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaIssueCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.IssueCertificate',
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
      'x-amz-target': v.literal('ACMPrivateCA.IssueCertificate'),
    }),
  ),
  sValidator('json', IssueCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
