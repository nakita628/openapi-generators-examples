import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddTagsToCertificateRequestSchema } from '../components'

export const xAmzTargetCertificateManagerAddTagsToCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.AddTagsToCertificate',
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
      'x-amz-target': "'CertificateManager.AddTagsToCertificate'",
    }),
  ),
  sValidator('json', AddTagsToCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
