import { Elysia } from 'elysia'
import {
  AssociateMemberToGroupRequestSchema,
  AssociateMemberToGroupResponseSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  UnsupportedOperationExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceAssociatemembertogroupModel } from './model'

export const xAmzTargetWorkmailserviceAssociatemembertogroup = new Elysia()
  .model({
    AssociateMemberToGroupRequest: AssociateMemberToGroupRequestSchema,
    AssociateMemberToGroupResponse: AssociateMemberToGroupResponseSchema,
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.AssociateMemberToGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceAssociatemembertogroupModel.AssociateMemberToGroupHeaders,
    body: 'AssociateMemberToGroupRequest',
    response: {
      200: 'AssociateMemberToGroupResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'EntityNotFoundException',
      483: 'EntityStateException',
      484: 'InvalidParameterException',
      485: 'OrganizationNotFoundException',
      486: 'OrganizationStateException',
      487: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description: "Adds a member (user or group) to the group's set.",
      operationId: 'AssociateMemberToGroup',
    },
  })
