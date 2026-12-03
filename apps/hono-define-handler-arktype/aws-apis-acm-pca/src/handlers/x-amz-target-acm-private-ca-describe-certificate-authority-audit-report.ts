import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportHandler } from '../routes'

export const xAmzTargetAcmPrivateCaDescribeCertificateAuthorityAuditReportHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
  postXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
