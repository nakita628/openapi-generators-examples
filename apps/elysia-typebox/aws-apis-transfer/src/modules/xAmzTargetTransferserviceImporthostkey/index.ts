import { Elysia } from 'elysia'
import {
  HostKeySchema,
  HostKeyDescriptionSchema,
  HostKeyIdSchema,
  ImportHostKeyRequestSchema,
  ImportHostKeyResponseSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceImporthostkeyModel } from './model'

export const xAmzTargetTransferserviceImporthostkey = new Elysia()
  .model({
    HostKey: HostKeySchema,
    HostKeyDescription: HostKeyDescriptionSchema,
    HostKeyId: HostKeyIdSchema,
    ImportHostKeyRequest: ImportHostKeyRequestSchema,
    ImportHostKeyResponse: ImportHostKeyResponseSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.ImportHostKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceImporthostkeyModel.ImportHostKeyHeaders,
    body: 'ImportHostKeyRequest',
    response: {
      200: 'ImportHostKeyResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceExistsException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Adds a host key to the server that's specified by the <code>ServerId</code> parameter.",
      operationId: 'ImportHostKey',
    },
  })
