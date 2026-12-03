import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportHandler } from '../routes'

export const xAmzTargetAcmPrivateCaCreateCertificateAuthorityAuditReportHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport',
  postXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
