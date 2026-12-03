import { Elysia } from 'elysia'
import {
  DeleteUserRequestSchema,
  DeleteUserResponseSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  UnsupportedOperationExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeleteuserModel } from './model'

export const xAmzTargetWorkmailserviceDeleteuser = new Elysia()
  .model({
    DeleteUserRequest: DeleteUserRequestSchema,
    DeleteUserResponse: DeleteUserResponseSchema,
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeleteuserModel.DeleteUserHeaders,
    body: 'DeleteUserRequest',
    response: {
      200: 'DeleteUserResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'EntityStateException',
      483: 'InvalidParameterException',
      484: 'OrganizationNotFoundException',
      485: 'OrganizationStateException',
      486: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a user from WorkMail and all subsequent systems. Before you can delete a user, the user state must be <code>DISABLED</code>. Use the <a>DescribeUser</a> action to confirm the user state.</p> <p>Deleting a user is permanent and cannot be undone. WorkMail archives user mailboxes for 30 days before they are permanently removed.</p>',
      operationId: 'DeleteUser',
    },
  })
