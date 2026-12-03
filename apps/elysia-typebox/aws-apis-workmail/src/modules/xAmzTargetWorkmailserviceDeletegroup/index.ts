import { Elysia } from 'elysia'
import {
  DeleteGroupRequestSchema,
  DeleteGroupResponseSchema,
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
import { XAmzTargetWorkmailserviceDeletegroupModel } from './model'

export const xAmzTargetWorkmailserviceDeletegroup = new Elysia()
  .model({
    DeleteGroupRequest: DeleteGroupRequestSchema,
    DeleteGroupResponse: DeleteGroupResponseSchema,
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
  .post('/#X-Amz-Target=WorkMailService.DeleteGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeletegroupModel.DeleteGroupHeaders,
    body: 'DeleteGroupRequest',
    response: {
      200: 'DeleteGroupResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'EntityStateException',
      483: 'InvalidParameterException',
      484: 'OrganizationNotFoundException',
      485: 'OrganizationStateException',
      486: 'UnsupportedOperationException',
    },
    detail: { tags: [], description: 'Deletes a group from WorkMail.', operationId: 'DeleteGroup' },
  })
