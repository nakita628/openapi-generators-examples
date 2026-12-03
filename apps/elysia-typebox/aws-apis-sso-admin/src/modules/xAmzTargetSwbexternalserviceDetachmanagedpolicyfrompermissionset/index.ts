import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DetachManagedPolicyFromPermissionSetRequestSchema,
  DetachManagedPolicyFromPermissionSetResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ManagedPolicyArnSchema,
  PermissionSetArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDetachmanagedpolicyfrompermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceDetachmanagedpolicyfrompermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DetachManagedPolicyFromPermissionSetRequest: DetachManagedPolicyFromPermissionSetRequestSchema,
    DetachManagedPolicyFromPermissionSetResponse:
      DetachManagedPolicyFromPermissionSetResponseSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ManagedPolicyArn: ManagedPolicyArnSchema,
    PermissionSetArn: PermissionSetArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceDetachmanagedpolicyfrompermissionsetModel.DetachManagedPolicyFromPermissionSetHeaders,
      body: 'DetachManagedPolicyFromPermissionSetRequest',
      response: {
        200: 'DetachManagedPolicyFromPermissionSetResponse',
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
          'Detaches the attached AWS managed policy ARN from the specified permission set.',
        operationId: 'DetachManagedPolicyFromPermissionSet',
      },
    },
  )
