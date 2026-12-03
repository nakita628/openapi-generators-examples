import { Elysia, t } from 'elysia'
import {
  DeleteHostKeyRequestSchema,
  HostKeyIdSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeletehostkeyModel } from './model'

export const xAmzTargetTransferserviceDeletehostkey = new Elysia()
  .model({
    DeleteHostKeyRequest: DeleteHostKeyRequestSchema,
    HostKeyId: HostKeyIdSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteHostKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeletehostkeyModel.DeleteHostKeyHeaders,
    body: 'DeleteHostKeyRequest',
    response: {
      200: t.Void(),
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: "Deletes the host key that's specified in the <code>HoskKeyId</code> parameter.",
      operationId: 'DeleteHostKey',
    },
  })
