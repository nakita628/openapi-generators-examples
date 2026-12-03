import { Elysia } from 'elysia'
import {
  CreateUserRequestSchema,
  CreateUserResponseSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidPasswordExceptionSchema,
  NameAvailabilityExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PasswordSchema,
  ReservedNameExceptionSchema,
  StringSchema,
  UnsupportedOperationExceptionSchema,
  UserNameSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceCreateuserModel } from './model'

export const xAmzTargetWorkmailserviceCreateuser = new Elysia()
  .model({
    CreateUserRequest: CreateUserRequestSchema,
    CreateUserResponse: CreateUserResponseSchema,
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidPasswordException: InvalidPasswordExceptionSchema,
    NameAvailabilityException: NameAvailabilityExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Password: PasswordSchema,
    ReservedNameException: ReservedNameExceptionSchema,
    String: StringSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    UserName: UserNameSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.CreateUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceCreateuserModel.CreateUserHeaders,
    body: 'CreateUserRequest',
    response: {
      200: 'CreateUserResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'InvalidParameterException',
      483: 'InvalidPasswordException',
      484: 'NameAvailabilityException',
      485: 'OrganizationNotFoundException',
      486: 'OrganizationStateException',
      487: 'ReservedNameException',
      488: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        'Creates a user who can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
      operationId: 'CreateUser',
    },
  })
