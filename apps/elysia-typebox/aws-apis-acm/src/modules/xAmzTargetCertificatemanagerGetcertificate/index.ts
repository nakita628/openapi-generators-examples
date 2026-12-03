import { Elysia } from 'elysia'
import {
  ArnSchema,
  CertificateBodySchema,
  CertificateChainSchema,
  GetCertificateRequestSchema,
  GetCertificateResponseSchema,
  InvalidArnExceptionSchema,
  RequestInProgressExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerGetcertificateModel } from './model'

export const xAmzTargetCertificatemanagerGetcertificate = new Elysia()
  .model({
    Arn: ArnSchema,
    CertificateBody: CertificateBodySchema,
    CertificateChain: CertificateChainSchema,
    GetCertificateRequest: GetCertificateRequestSchema,
    GetCertificateResponse: GetCertificateResponseSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    RequestInProgressException: RequestInProgressExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.GetCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCertificatemanagerGetcertificateModel.GetCertificateHeaders,
    body: 'GetCertificateRequest',
    response: {
      200: 'GetCertificateResponse',
      480: 'ResourceNotFoundException',
      481: 'RequestInProgressException',
      482: 'InvalidArnException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves an Amazon-issued certificate and its certificate chain. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. All of the certificates are base64 encoded. You can use <a href="https://wiki.openssl.org/index.php/Command_Line_Utilities">OpenSSL</a> to decode the certificates and inspect individual fields.',
      operationId: 'GetCertificate',
    },
  })
