import { Elysia, t } from 'elysia'
import {
  DeleteAccessRequestSchema,
  ExternalIdSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeleteaccessModel } from './model'

export const xAmzTargetTransferserviceDeleteaccess = new Elysia()
  .model({
    DeleteAccessRequest: DeleteAccessRequestSchema,
    ExternalId: ExternalIdSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteAccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeleteaccessModel.DeleteAccessHeaders,
    body: 'DeleteAccessRequest',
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
        'Allows you to delete the access specified in the <code>ServerID</code> and <code>ExternalID</code> parameters.',
      operationId: 'DeleteAccess',
    },
  })
