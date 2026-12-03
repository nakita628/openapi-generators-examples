import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientRequestTokenSchema,
  CollectionIdSchema,
  ConflictExceptionSchema,
  DeleteUserRequestSchema,
  DeleteUserResponseSchema,
  IdempotentParameterMismatchExceptionSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UserIdSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDeleteuserModel } from './model'

export const xAmzTargetRekognitionserviceDeleteuser = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CollectionId: CollectionIdSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteUserRequest: DeleteUserRequestSchema,
    DeleteUserResponse: DeleteUserResponseSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UserId: UserIdSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DeleteUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDeleteuserModel.DeleteUserHeaders,
    body: 'DeleteUserRequest',
    response: {
      200: 'DeleteUserResponse',
      480: 'InvalidParameterException',
      481: 'ConflictException',
      482: 'ResourceNotFoundException',
      483: 'ProvisionedThroughputExceededException',
      484: 'IdempotentParameterMismatchException',
      485: 'AccessDeniedException',
      486: 'InternalServerError',
      487: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified UserID within the collection. Faces that are associated with the UserID are disassociated from the UserID before deleting the specified UserID. If the specified <code>Collection</code> or <code>UserID</code> is already deleted or not found, a <code>ResourceNotFoundException</code> will be thrown. If the action is successful with a 200 response, an empty HTTP body is returned. ',
      operationId: 'DeleteUser',
    },
  })
