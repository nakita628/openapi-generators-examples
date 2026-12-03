import { Elysia, t } from 'elysia'
import {
  CertificateIdSchema,
  DeleteCertificateRequestSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeletecertificateModel } from './model'

export const xAmzTargetTransferserviceDeletecertificate = new Elysia()
  .model({
    CertificateId: CertificateIdSchema,
    DeleteCertificateRequest: DeleteCertificateRequestSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeletecertificateModel.DeleteCertificateHeaders,
    body: 'DeleteCertificateRequest',
    response: {
      200: t.Void(),
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Deletes the certificate that's specified in the <code>CertificateId</code> parameter.",
      operationId: 'DeleteCertificate',
    },
  })
