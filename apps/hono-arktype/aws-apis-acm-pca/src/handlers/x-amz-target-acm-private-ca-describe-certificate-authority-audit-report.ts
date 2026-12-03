import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeCertificateAuthorityAuditReportRequestSchema } from '../components'

export const xAmzTargetAcmPrivateCaDescribeCertificateAuthorityAuditReportHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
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
      'x-amz-target': "'ACMPrivateCA.DescribeCertificateAuthorityAuditReport'",
    }),
  ),
  sValidator('json', DescribeCertificateAuthorityAuditReportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
