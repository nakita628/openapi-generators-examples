import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ListMailboxPermissionsRequestSchema,
  ListMailboxPermissionsResponseSchema,
  MaxResultsSchema,
  MemberTypeSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PermissionSchema,
  PermissionTypeSchema,
  PermissionValuesSchema,
  PermissionsSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListmailboxpermissionsModel } from './model'

export const xAmzTargetWorkmailserviceListmailboxpermissions = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListMailboxPermissionsRequest: ListMailboxPermissionsRequestSchema,
    ListMailboxPermissionsResponse: ListMailboxPermissionsResponseSchema,
    MaxResults: MaxResultsSchema,
    MemberType: MemberTypeSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Permission: PermissionSchema,
    PermissionType: PermissionTypeSchema,
    PermissionValues: PermissionValuesSchema,
    Permissions: PermissionsSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListMailboxPermissions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListmailboxpermissionsModel.ListMailboxPermissionsQuery,
    headers: XAmzTargetWorkmailserviceListmailboxpermissionsModel.ListMailboxPermissionsHeaders,
    body: 'ListMailboxPermissionsRequest',
    response: {
      200: 'ListMailboxPermissionsResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidParameterException',
      482: 'OrganizationNotFoundException',
      483: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Lists the mailbox permissions associated with a user, group, or resource mailbox.',
      operationId: 'ListMailboxPermissions',
    },
  })
