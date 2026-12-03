import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetCertificateRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaGetCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetCertificate',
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
      'x-amz-target': "'ACMPrivateCA.GetCertificate'",
    }),
  ),
  sValidator('json', GetCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
