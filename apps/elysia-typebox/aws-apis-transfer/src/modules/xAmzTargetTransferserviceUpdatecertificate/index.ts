import { Elysia } from 'elysia'
import {
  CertDateSchema,
  CertificateIdSchema,
  DescriptionSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateCertificateRequestSchema,
  UpdateCertificateResponseSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceUpdatecertificateModel } from './model'

export const xAmzTargetTransferserviceUpdatecertificate = new Elysia()
  .model({
    CertDate: CertDateSchema,
    CertificateId: CertificateIdSchema,
    Description: DescriptionSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateCertificateRequest: UpdateCertificateRequestSchema,
    UpdateCertificateResponse: UpdateCertificateResponseSchema,
  })
  .post('/#X-Amz-Target=TransferService.UpdateCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceUpdatecertificateModel.UpdateCertificateHeaders,
    body: 'UpdateCertificateRequest',
    response: {
      200: 'UpdateCertificateResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates the active and inactive dates for a certificate.',
      operationId: 'UpdateCertificate',
    },
  })
