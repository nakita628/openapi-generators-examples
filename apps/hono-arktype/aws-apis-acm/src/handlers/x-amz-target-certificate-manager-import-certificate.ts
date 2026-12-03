import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImportCertificateRequestSchema } from '../components'

export const xAmzTargetCertificateManagerImportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ImportCertificate',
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
      'x-amz-target': "'CertificateManager.ImportCertificate'",
    }),
  ),
  sValidator('json', ImportCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
