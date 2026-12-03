import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RequestCertificateRequestSchema } from '../components'

export const xAmzTargetCertificateManagerRequestCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.RequestCertificate',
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
      'x-amz-target': "'CertificateManager.RequestCertificate'",
    }),
  ),
  sValidator('json', RequestCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
