import { Elysia } from 'elysia'
import {
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidPasswordExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PasswordSchema,
  ResetPasswordRequestSchema,
  ResetPasswordResponseSchema,
  UnsupportedOperationExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceResetpasswordModel } from './model'

export const xAmzTargetWorkmailserviceResetpassword = new Elysia()
  .model({
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidPasswordException: InvalidPasswordExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Password: PasswordSchema,
    ResetPasswordRequest: ResetPasswordRequestSchema,
    ResetPasswordResponse: ResetPasswordResponseSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ResetPassword', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceResetpasswordModel.ResetPasswordHeaders,
    body: 'ResetPasswordRequest',
    response: {
      200: 'ResetPasswordResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'EntityNotFoundException',
      483: 'EntityStateException',
      484: 'InvalidParameterException',
      485: 'InvalidPasswordException',
      486: 'OrganizationNotFoundException',
      487: 'OrganizationStateException',
      488: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description: 'Allows the administrator to reset the password for a user.',
      operationId: 'ResetPassword',
    },
  })
