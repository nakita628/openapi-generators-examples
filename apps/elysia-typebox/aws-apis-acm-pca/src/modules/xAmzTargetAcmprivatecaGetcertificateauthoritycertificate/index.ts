import { Elysia } from 'elysia'
import {
  ArnSchema,
  CertificateBodySchema,
  CertificateChainSchema,
  GetCertificateAuthorityCertificateRequestSchema,
  GetCertificateAuthorityCertificateResponseSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaGetcertificateauthoritycertificateModel } from './model'

export const xAmzTargetAcmprivatecaGetcertificateauthoritycertificate = new Elysia()
  .model({
    Arn: ArnSchema,
    CertificateBody: CertificateBodySchema,
    CertificateChain: CertificateChainSchema,
    GetCertificateAuthorityCertificateRequest: GetCertificateAuthorityCertificateRequestSchema,
    GetCertificateAuthorityCertificateResponse: GetCertificateAuthorityCertificateResponseSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAcmprivatecaGetcertificateauthoritycertificateModel.GetCertificateAuthorityCertificateHeaders,
      body: 'GetCertificateAuthorityCertificateRequest',
      response: {
        200: 'GetCertificateAuthorityCertificateResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidStateException',
        482: 'InvalidArnException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves the certificate and certificate chain for your private certificate authority (CA) or one that has been shared with you. Both the certificate and the chain are base64 PEM-encoded. The chain does not include the CA certificate. Each certificate in the chain signs the one before it. ',
        operationId: 'GetCertificateAuthorityCertificate',
      },
    },
  )
