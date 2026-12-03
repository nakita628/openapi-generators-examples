import { Elysia } from 'elysia'
import {
  ArnSchema,
  CertificateBodySchema,
  CertificateChainSchema,
  ExportCertificateRequestSchema,
  ExportCertificateResponseSchema,
  InvalidArnExceptionSchema,
  PassphraseBlobSchema,
  PrivateKeySchema,
  RequestInProgressExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCertificatemanagerExportcertificateModel } from './model'

export const xAmzTargetCertificatemanagerExportcertificate = new Elysia()
  .model({
    Arn: ArnSchema,
    CertificateBody: CertificateBodySchema,
    CertificateChain: CertificateChainSchema,
    ExportCertificateRequest: ExportCertificateRequestSchema,
    ExportCertificateResponse: ExportCertificateResponseSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    PassphraseBlob: PassphraseBlobSchema,
    PrivateKey: PrivateKeySchema,
    RequestInProgressException: RequestInProgressExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CertificateManager.ExportCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCertificatemanagerExportcertificateModel.ExportCertificateHeaders,
    body: 'ExportCertificateRequest',
    response: {
      200: 'ExportCertificateResponse',
      480: 'ResourceNotFoundException',
      481: 'RequestInProgressException',
      482: 'InvalidArnException',
    },
    detail: {
      tags: [],
      description:
        '<p>Exports a private certificate issued by a private certificate authority (CA) for use anywhere. The exported file contains the certificate, the certificate chain, and the encrypted private 2048-bit RSA key associated with the public key that is embedded in the certificate. For security, you must assign a passphrase for the private key when exporting it. </p> <p>For information about exporting and formatting a certificate using the ACM console or CLI, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-export-private.html">Export a Private Certificate</a>.</p>',
      operationId: 'ExportCertificate',
    },
  })
