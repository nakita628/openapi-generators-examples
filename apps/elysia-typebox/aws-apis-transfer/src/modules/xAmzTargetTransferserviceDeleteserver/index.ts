import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteServerRequestSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeleteserverModel } from './model'

export const xAmzTargetTransferserviceDeleteserver = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteServerRequest: DeleteServerRequestSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteServer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeleteserverModel.DeleteServerHeaders,
    body: 'DeleteServerRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ServiceUnavailableException',
      482: 'InternalServiceError',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the file transfer protocol-enabled server that you specify.</p> <p>No response returns from this operation.</p>',
      operationId: 'DeleteServer',
    },
  })
