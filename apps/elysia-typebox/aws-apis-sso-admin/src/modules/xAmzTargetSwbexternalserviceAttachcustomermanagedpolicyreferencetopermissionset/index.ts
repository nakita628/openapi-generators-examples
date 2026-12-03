import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema,
  AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema,
  ConflictExceptionSchema,
  CustomerManagedPolicyReferenceSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ManagedPolicyNameSchema,
  ManagedPolicyPathSchema,
  PermissionSetArnSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceAttachcustomermanagedpolicyreferencetopermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceAttachcustomermanagedpolicyreferencetopermissionset =
  new Elysia()
    .model({
      AccessDeniedException: AccessDeniedExceptionSchema,
      AttachCustomerManagedPolicyReferenceToPermissionSetRequest:
        AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema,
      AttachCustomerManagedPolicyReferenceToPermissionSetResponse:
        AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema,
      ConflictException: ConflictExceptionSchema,
      CustomerManagedPolicyReference: CustomerManagedPolicyReferenceSchema,
      InstanceArn: InstanceArnSchema,
      InternalServerException: InternalServerExceptionSchema,
      ManagedPolicyName: ManagedPolicyNameSchema,
      ManagedPolicyPath: ManagedPolicyPathSchema,
      PermissionSetArn: PermissionSetArnSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetSwbexternalserviceAttachcustomermanagedpolicyreferencetopermissionsetModel.AttachCustomerManagedPolicyReferenceToPermissionSetHeaders,
        body: 'AttachCustomerManagedPolicyReferenceToPermissionSetRequest',
        response: {
          200: 'AttachCustomerManagedPolicyReferenceToPermissionSetResponse',
          480: 'ResourceNotFoundException',
          481: 'InternalServerException',
          482: 'ServiceQuotaExceededException',
          483: 'ThrottlingException',
          484: 'ValidationException',
          485: 'AccessDeniedException',
          486: 'ConflictException',
        },
        detail: {
          tags: [],
          description:
            'Attaches the specified customer managed policy to the specified <a>PermissionSet</a>.',
          operationId: 'AttachCustomerManagedPolicyReferenceToPermissionSet',
        },
      },
    )
