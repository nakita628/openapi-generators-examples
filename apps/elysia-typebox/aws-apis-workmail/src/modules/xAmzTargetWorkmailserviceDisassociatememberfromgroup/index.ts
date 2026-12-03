import { Elysia } from 'elysia'
import {
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  DisassociateMemberFromGroupRequestSchema,
  DisassociateMemberFromGroupResponseSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  UnsupportedOperationExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDisassociatememberfromgroupModel } from './model'

export const xAmzTargetWorkmailserviceDisassociatememberfromgroup = new Elysia()
  .model({
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    DisassociateMemberFromGroupRequest: DisassociateMemberFromGroupRequestSchema,
    DisassociateMemberFromGroupResponse: DisassociateMemberFromGroupResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceDisassociatememberfromgroupModel.DisassociateMemberFromGroupHeaders,
    body: 'DisassociateMemberFromGroupRequest',
    response: {
      200: 'DisassociateMemberFromGroupResponse',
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
      description: 'Removes a member from a group.',
      operationId: 'DisassociateMemberFromGroup',
    },
  })
