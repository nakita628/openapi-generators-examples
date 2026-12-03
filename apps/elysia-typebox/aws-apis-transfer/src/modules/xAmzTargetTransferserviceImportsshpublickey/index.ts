import { Elysia } from 'elysia'
import {
  ImportSshPublicKeyRequestSchema,
  ImportSshPublicKeyResponseSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  SshPublicKeyBodySchema,
  SshPublicKeyIdSchema,
  ThrottlingExceptionSchema,
  UserNameSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceImportsshpublickeyModel } from './model'

export const xAmzTargetTransferserviceImportsshpublickey = new Elysia()
  .model({
    ImportSshPublicKeyRequest: ImportSshPublicKeyRequestSchema,
    ImportSshPublicKeyResponse: ImportSshPublicKeyResponseSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    SshPublicKeyBody: SshPublicKeyBodySchema,
    SshPublicKeyId: SshPublicKeyIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UserName: UserNameSchema,
  })
  .post('/#X-Amz-Target=TransferService.ImportSshPublicKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceImportsshpublickeyModel.ImportSshPublicKeyHeaders,
    body: 'ImportSshPublicKeyRequest',
    response: {
      200: 'ImportSshPublicKeyResponse',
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
        '<p>Adds a Secure Shell (SSH) public key to a user account identified by a <code>UserName</code> value assigned to the specific file transfer protocol-enabled server, identified by <code>ServerId</code>.</p> <p>The response returns the <code>UserName</code> value, the <code>ServerId</code> value, and the name of the <code>SshPublicKeyId</code>.</p>',
      operationId: 'ImportSshPublicKey',
    },
  })
