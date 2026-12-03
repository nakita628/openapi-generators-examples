import { Elysia } from 'elysia'
import {
  CreateGroupRequestSchema,
  CreateGroupResponseSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  GroupNameSchema,
  InvalidParameterExceptionSchema,
  NameAvailabilityExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ReservedNameExceptionSchema,
  UnsupportedOperationExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceCreategroupModel } from './model'

export const xAmzTargetWorkmailserviceCreategroup = new Elysia()
  .model({
    CreateGroupRequest: CreateGroupRequestSchema,
    CreateGroupResponse: CreateGroupResponseSchema,
    DirectoryServiceAuthenticationFailedException:
      DirectoryServiceAuthenticationFailedExceptionSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    GroupName: GroupNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NameAvailabilityException: NameAvailabilityExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ReservedNameException: ReservedNameExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.CreateGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceCreategroupModel.CreateGroupHeaders,
    body: 'CreateGroupRequest',
    response: {
      200: 'CreateGroupResponse',
      480: 'DirectoryServiceAuthenticationFailedException',
      481: 'DirectoryUnavailableException',
      482: 'InvalidParameterException',
      483: 'NameAvailabilityException',
      484: 'OrganizationNotFoundException',
      485: 'OrganizationStateException',
      486: 'ReservedNameException',
      487: 'UnsupportedOperationException',
    },
    detail: {
      tags: [],
      description:
        'Creates a group that can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
      operationId: 'CreateGroup',
    },
  })
