import { Elysia } from 'elysia'
import {
  DeleteMailboxPermissionsRequestSchema,
  DeleteMailboxPermissionsResponseSchema,
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeletemailboxpermissionsModel } from './model'

export const xAmzTargetWorkmailserviceDeletemailboxpermissions = new Elysia()
  .model({
    DeleteMailboxPermissionsRequest: DeleteMailboxPermissionsRequestSchema,
    DeleteMailboxPermissionsResponse: DeleteMailboxPermissionsResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    EntityStateException: EntityStateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteMailboxPermissions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeletemailboxpermissionsModel.DeleteMailboxPermissionsHeaders,
    body: 'DeleteMailboxPermissionsRequest',
    response: {
      200: 'DeleteMailboxPermissionsResponse',
      480: 'EntityNotFoundException',
      481: 'EntityStateException',
      482: 'InvalidParameterException',
      483: 'OrganizationNotFoundException',
      484: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Deletes permissions granted to a member (user or group).',
      operationId: 'DeleteMailboxPermissions',
    },
  })
