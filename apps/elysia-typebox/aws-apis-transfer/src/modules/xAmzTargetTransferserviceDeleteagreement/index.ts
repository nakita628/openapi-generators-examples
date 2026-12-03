import { Elysia, t } from 'elysia'
import {
  AgreementIdSchema,
  DeleteAgreementRequestSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeleteagreementModel } from './model'

export const xAmzTargetTransferserviceDeleteagreement = new Elysia()
  .model({
    AgreementId: AgreementIdSchema,
    DeleteAgreementRequest: DeleteAgreementRequestSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteAgreement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeleteagreementModel.DeleteAgreementHeaders,
    body: 'DeleteAgreementRequest',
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
        "Delete the agreement that's specified in the provided <code>AgreementId</code>.",
      operationId: 'DeleteAgreement',
    },
  })
