import { Elysia } from 'elysia'
import {
  ArnSchema,
  CsrBodySchema,
  GetCertificateAuthorityCsrRequestSchema,
  GetCertificateAuthorityCsrResponseSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  RequestFailedExceptionSchema,
  RequestInProgressExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaGetcertificateauthoritycsrModel } from './model'

export const xAmzTargetAcmprivatecaGetcertificateauthoritycsr = new Elysia()
  .model({
    Arn: ArnSchema,
    CsrBody: CsrBodySchema,
    GetCertificateAuthorityCsrRequest: GetCertificateAuthorityCsrRequestSchema,
    GetCertificateAuthorityCsrResponse: GetCertificateAuthorityCsrResponseSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    RequestFailedException: RequestFailedExceptionSchema,
    RequestInProgressException: RequestInProgressExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAcmprivatecaGetcertificateauthoritycsrModel.GetCertificateAuthorityCsrHeaders,
    body: 'GetCertificateAuthorityCsrRequest',
    response: {
      200: 'GetCertificateAuthorityCsrResponse',
      480: 'RequestInProgressException',
      481: 'RequestFailedException',
      482: 'ResourceNotFoundException',
      483: 'InvalidArnException',
      484: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the certificate signing request (CSR) for your private certificate authority (CA). The CSR is created when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA. Then import the signed certificate back into Amazon Web Services Private CA by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ImportCertificateAuthorityCertificate.html">ImportCertificateAuthorityCertificate</a> action. The CSR is returned as a base64 PEM-encoded string. ',
      operationId: 'GetCertificateAuthorityCsr',
    },
  })
