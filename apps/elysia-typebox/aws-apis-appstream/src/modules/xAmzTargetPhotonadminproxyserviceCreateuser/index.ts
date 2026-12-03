import { Elysia } from 'elysia'
import {
  AuthenticationTypeSchema,
  CreateUserRequestSchema,
  CreateUserResultSchema,
  InvalidAccountStatusExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  LimitExceededExceptionSchema,
  MessageActionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  UserAttributeValueSchema,
  UsernameSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceCreateuserModel } from './model'

export const xAmzTargetPhotonadminproxyserviceCreateuser = new Elysia()
  .model({
    AuthenticationType: AuthenticationTypeSchema,
    CreateUserRequest: CreateUserRequestSchema,
    CreateUserResult: CreateUserResultSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MessageAction: MessageActionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    UserAttributeValue: UserAttributeValueSchema,
    Username: UsernameSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.CreateUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceCreateuserModel.CreateUserHeaders,
    body: 'CreateUserRequest',
    response: {
      200: 'CreateUserResult',
      480: 'ResourceAlreadyExistsException',
      481: 'InvalidAccountStatusException',
      482: 'InvalidParameterCombinationException',
      483: 'LimitExceededException',
      484: 'OperationNotPermittedException',
    },
    detail: {
      tags: [],
      description: 'Creates a new user in the user pool.',
      operationId: 'CreateUser',
    },
  })
