import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IssueCertificateRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaIssueCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.IssueCertificate',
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
      'x-amz-target': "'ACMPrivateCA.IssueCertificate'",
    }),
  ),
  sValidator('json', IssueCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
