import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PermissionTypeSchema,
  PermissionValuesSchema,
  PutMailboxPermissionsRequestSchema,
  PutMailboxPermissionsResponseSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailservicePutmailboxpermissionsModel } from './model'

export const xAmzTargetWorkmailservicePutmailboxpermissions = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    PermissionType: PermissionTypeSchema,
    PermissionValues: PermissionValuesSchema,
    PutMailboxPermissionsRequest: PutMailboxPermissionsRequestSchema,
    PutMailboxPermissionsResponse: PutMailboxPermissionsResponseSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.PutMailboxPermissions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailservicePutmailboxpermissionsModel.PutMailboxPermissionsHeaders,
    body: 'PutMailboxPermissionsRequest',
    response: {
      200: 'PutMailboxPermissionsResponse',
      480: 'EntityNotFoundException',
      481: 'EntityStateException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description:
        'Sets permissions for a user, group, or resource. This replaces any pre-existing permissions.',
      operationId: 'PutMailboxPermissions',
    },
  })
