import { Elysia } from 'elysia'
import {
  CertDateSchema,
  CertificateBodyTypeSchema,
  CertificateChainTypeSchema,
  CertificateIdSchema,
  CertificateUsageTypeSchema,
  DescriptionSchema,
  ImportCertificateRequestSchema,
  ImportCertificateResponseSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PrivateKeyTypeSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceImportcertificateModel } from './model'

export const xAmzTargetTransferserviceImportcertificate = new Elysia()
  .model({
    CertDate: CertDateSchema,
    CertificateBodyType: CertificateBodyTypeSchema,
    CertificateChainType: CertificateChainTypeSchema,
    CertificateId: CertificateIdSchema,
    CertificateUsageType: CertificateUsageTypeSchema,
    Description: DescriptionSchema,
    ImportCertificateRequest: ImportCertificateRequestSchema,
    ImportCertificateResponse: ImportCertificateResponseSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PrivateKeyType: PrivateKeyTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=TransferService.ImportCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceImportcertificateModel.ImportCertificateHeaders,
    body: 'ImportCertificateRequest',
    response: {
      200: 'ImportCertificateResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Imports the signing and encryption certificates that you need to create local (AS2) profiles and partner profiles.',
      operationId: 'ImportCertificate',
    },
  })
