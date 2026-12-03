import { Elysia, t } from 'elysia'
import {
  DeleteSshPublicKeyRequestSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  SshPublicKeyIdSchema,
  ThrottlingExceptionSchema,
  UserNameSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeletesshpublickeyModel } from './model'

export const xAmzTargetTransferserviceDeletesshpublickey = new Elysia()
  .model({
    DeleteSshPublicKeyRequest: DeleteSshPublicKeyRequestSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    SshPublicKeyId: SshPublicKeyIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UserName: UserNameSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteSshPublicKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeletesshpublickeyModel.DeleteSshPublicKeyHeaders,
    body: 'DeleteSshPublicKeyRequest',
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
      description: "Deletes a user's Secure Shell (SSH) public key.",
      operationId: 'DeleteSshPublicKey',
    },
  })
