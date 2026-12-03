import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateCertificateAuthorityAuditReportRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaCreateCertificateAuthorityAuditReportHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport',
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
      'x-amz-target': "'ACMPrivateCA.CreateCertificateAuthorityAuditReport'",
    }),
  ),
  sValidator('json', CreateCertificateAuthorityAuditReportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
