import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportCertificateRequestSchema } from '../components'

export const xAmzTargetCertificateManagerExportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ExportCertificate',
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
      'x-amz-target': "'CertificateManager.ExportCertificate'",
    }),
  ),
  sValidator('json', ExportCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
