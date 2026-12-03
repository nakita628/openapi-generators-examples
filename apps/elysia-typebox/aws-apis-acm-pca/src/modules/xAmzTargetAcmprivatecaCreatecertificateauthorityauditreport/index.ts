import { Elysia } from 'elysia'
import {
  ArnSchema,
  AuditReportIdSchema,
  AuditReportResponseFormatSchema,
  CreateCertificateAuthorityAuditReportRequestSchema,
  CreateCertificateAuthorityAuditReportResponseSchema,
  InvalidArgsExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  RequestFailedExceptionSchema,
  RequestInProgressExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketNameSchema,
  S3KeySchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaCreatecertificateauthorityauditreportModel } from './model'

export const xAmzTargetAcmprivatecaCreatecertificateauthorityauditreport = new Elysia()
  .model({
    Arn: ArnSchema,
    AuditReportId: AuditReportIdSchema,
    AuditReportResponseFormat: AuditReportResponseFormatSchema,
    CreateCertificateAuthorityAuditReportRequest:
      CreateCertificateAuthorityAuditReportRequestSchema,
    CreateCertificateAuthorityAuditReportResponse:
      CreateCertificateAuthorityAuditReportResponseSchema,
    InvalidArgsException: InvalidArgsExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    RequestFailedException: RequestFailedExceptionSchema,
    RequestInProgressException: RequestInProgressExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3BucketName: S3BucketNameSchema,
    S3Key: S3KeySchema,
  })
  .post(
    '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAcmprivatecaCreatecertificateauthorityauditreportModel.CreateCertificateAuthorityAuditReportHeaders,
      body: 'CreateCertificateAuthorityAuditReportRequest',
      response: {
        200: 'CreateCertificateAuthorityAuditReportResponse',
        480: 'RequestInProgressException',
        481: 'RequestFailedException',
        482: 'ResourceNotFoundException',
        483: 'InvalidArnException',
        484: 'InvalidArgsException',
        485: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates an audit report that lists every time that your CA private key is used. The report is saved in the Amazon S3 bucket that you specify on input. The <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_IssueCertificate.html">IssueCertificate</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> actions use the private key. </p> <note> <p>Both Amazon Web Services Private CA and the IAM principal must have permission to write to the S3 bucket that you specify. If the IAM principal making the call does not have permission to write to the bucket, then an exception is thrown. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html#s3-policies">Access policies for CRLs in Amazon S3</a>.</p> </note> <p>Amazon Web Services Private CA assets that are stored in Amazon S3 can be protected with encryption. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaAuditReport.html#audit-report-encryption">Encrypting Your Audit Reports</a>.</p> <note> <p>You can generate a maximum of one report every 30 minutes.</p> </note>',
        operationId: 'CreateCertificateAuthorityAuditReport',
      },
    },
  )
