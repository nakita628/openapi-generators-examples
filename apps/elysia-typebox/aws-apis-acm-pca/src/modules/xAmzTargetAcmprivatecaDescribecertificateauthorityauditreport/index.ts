import { Elysia } from 'elysia'
import {
  ArnSchema,
  AuditReportIdSchema,
  AuditReportStatusSchema,
  DescribeCertificateAuthorityAuditReportRequestSchema,
  DescribeCertificateAuthorityAuditReportResponseSchema,
  InvalidArgsExceptionSchema,
  InvalidArnExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketNameSchema,
  S3KeySchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaDescribecertificateauthorityauditreportModel } from './model'

export const xAmzTargetAcmprivatecaDescribecertificateauthorityauditreport = new Elysia()
  .model({
    Arn: ArnSchema,
    AuditReportId: AuditReportIdSchema,
    AuditReportStatus: AuditReportStatusSchema,
    DescribeCertificateAuthorityAuditReportRequest:
      DescribeCertificateAuthorityAuditReportRequestSchema,
    DescribeCertificateAuthorityAuditReportResponse:
      DescribeCertificateAuthorityAuditReportResponseSchema,
    InvalidArgsException: InvalidArgsExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3BucketName: S3BucketNameSchema,
    S3Key: S3KeySchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAcmprivatecaDescribecertificateauthorityauditreportModel.DescribeCertificateAuthorityAuditReportHeaders,
      body: 'DescribeCertificateAuthorityAuditReportRequest',
      response: {
        200: 'DescribeCertificateAuthorityAuditReportResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidArnException',
        482: 'InvalidArgsException',
      },
      detail: {
        tags: [],
        description:
          'Lists information about a specific audit report created by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action. Audit information is created every time the certificate authority (CA) private key is used. The private key is used when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_IssueCertificate.html">IssueCertificate</a> action or the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> action. ',
        operationId: 'DescribeCertificateAuthorityAuditReport',
      },
    },
  )
