import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RevokeCertificateRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaRevokeCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.RevokeCertificate',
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
      'x-amz-target': "'ACMPrivateCA.RevokeCertificate'",
    }),
  ),
  sValidator('json', RevokeCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
