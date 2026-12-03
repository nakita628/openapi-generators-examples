import { Elysia } from 'elysia'
import {
  ArnSchema,
  CertificateBodySchema,
  CertificateChainSchema,
  GetCertificateRequestSchema,
  GetCertificateResponseSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  RequestFailedExceptionSchema,
  RequestInProgressExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaGetcertificateModel } from './model'

export const xAmzTargetAcmprivatecaGetcertificate = new Elysia()
  .model({
    Arn: ArnSchema,
    CertificateBody: CertificateBodySchema,
    CertificateChain: CertificateChainSchema,
    GetCertificateRequest: GetCertificateRequestSchema,
    GetCertificateResponse: GetCertificateResponseSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    RequestFailedException: RequestFailedExceptionSchema,
    RequestInProgressException: RequestInProgressExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.GetCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAcmprivatecaGetcertificateModel.GetCertificateHeaders,
    body: 'GetCertificateRequest',
    response: {
      200: 'GetCertificateResponse',
      480: 'RequestInProgressException',
      481: 'RequestFailedException',
      482: 'ResourceNotFoundException',
      483: 'InvalidArnException',
      484: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a certificate from your private CA or one that has been shared with you. The ARN of the certificate is returned when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_IssueCertificate.html">IssueCertificate</a> action. You must specify both the ARN of your private CA and the ARN of the issued certificate when calling the <b>GetCertificate</b> action. You can retrieve the certificate if it is in the <b>ISSUED</b> state. You can call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action to create a report that contains information about all of the certificates issued and revoked by your private CA. ',
      operationId: 'GetCertificate',
    },
  })
