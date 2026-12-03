import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DurationSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  PermissionSetDescriptionSchema,
  RelayStateSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdatePermissionSetRequestSchema,
  UpdatePermissionSetResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceUpdatepermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceUpdatepermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    Duration: DurationSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionSetDescription: PermissionSetDescriptionSchema,
    RelayState: RelayStateSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdatePermissionSetRequest: UpdatePermissionSetRequestSchema,
    UpdatePermissionSetResponse: UpdatePermissionSetResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SWBExternalService.UpdatePermissionSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSwbexternalserviceUpdatepermissionsetModel.UpdatePermissionSetHeaders,
    body: 'UpdatePermissionSetRequest',
    response: {
      200: 'UpdatePermissionSetResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Updates an existing permission set.',
      operationId: 'UpdatePermissionSet',
    },
  })
