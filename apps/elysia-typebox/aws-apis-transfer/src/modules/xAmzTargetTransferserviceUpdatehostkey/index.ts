import { Elysia } from 'elysia'
import {
  HostKeyDescriptionSchema,
  HostKeyIdSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateHostKeyRequestSchema,
  UpdateHostKeyResponseSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceUpdatehostkeyModel } from './model'

export const xAmzTargetTransferserviceUpdatehostkey = new Elysia()
  .model({
    HostKeyDescription: HostKeyDescriptionSchema,
    HostKeyId: HostKeyIdSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateHostKeyRequest: UpdateHostKeyRequestSchema,
    UpdateHostKeyResponse: UpdateHostKeyResponseSchema,
  })
  .post('/#X-Amz-Target=TransferService.UpdateHostKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceUpdatehostkeyModel.UpdateHostKeyHeaders,
    body: 'UpdateHostKeyRequest',
    response: {
      200: 'UpdateHostKeyResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Updates the description for the host key that's specified by the <code>ServerId</code> and <code>HostKeyId</code> parameters.",
      operationId: 'UpdateHostKey',
    },
  })
