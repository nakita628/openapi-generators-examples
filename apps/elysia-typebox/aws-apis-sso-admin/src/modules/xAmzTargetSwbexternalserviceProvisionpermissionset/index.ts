import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  ConflictExceptionSchema,
  DateSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  PermissionSetProvisioningStatusSchema,
  ProvisionPermissionSetRequestSchema,
  ProvisionPermissionSetResponseSchema,
  ProvisionTargetTypeSchema,
  ReasonSchema,
  ResourceNotFoundExceptionSchema,
  StatusValuesSchema,
  TargetIdSchema,
  ThrottlingExceptionSchema,
  UUIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceProvisionpermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceProvisionpermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    ConflictException: ConflictExceptionSchema,
    Date: DateSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionSetProvisioningStatus: PermissionSetProvisioningStatusSchema,
    ProvisionPermissionSetRequest: ProvisionPermissionSetRequestSchema,
    ProvisionPermissionSetResponse: ProvisionPermissionSetResponseSchema,
    ProvisionTargetType: ProvisionTargetTypeSchema,
    Reason: ReasonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusValues: StatusValuesSchema,
    TargetId: TargetIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UUId: UUIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SWBExternalService.ProvisionPermissionSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSwbexternalserviceProvisionpermissionsetModel.ProvisionPermissionSetHeaders,
    body: 'ProvisionPermissionSetRequest',
    response: {
      200: 'ProvisionPermissionSetResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'The process by which a specified permission set is provisioned to the specified target.',
      operationId: 'ProvisionPermissionSet',
    },
  })
