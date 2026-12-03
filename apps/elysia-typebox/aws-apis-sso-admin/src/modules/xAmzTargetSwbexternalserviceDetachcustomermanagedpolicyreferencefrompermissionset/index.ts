import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CustomerManagedPolicyReferenceSchema,
  DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema,
  DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ManagedPolicyNameSchema,
  ManagedPolicyPathSchema,
  PermissionSetArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDetachcustomermanagedpolicyreferencefrompermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceDetachcustomermanagedpolicyreferencefrompermissionset =
  new Elysia()
    .model({
      AccessDeniedException: AccessDeniedExceptionSchema,
      ConflictException: ConflictExceptionSchema,
      CustomerManagedPolicyReference: CustomerManagedPolicyReferenceSchema,
      DetachCustomerManagedPolicyReferenceFromPermissionSetRequest:
        DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema,
      DetachCustomerManagedPolicyReferenceFromPermissionSetResponse:
        DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema,
      InstanceArn: InstanceArnSchema,
      InternalServerException: InternalServerExceptionSchema,
      ManagedPolicyName: ManagedPolicyNameSchema,
      ManagedPolicyPath: ManagedPolicyPathSchema,
      PermissionSetArn: PermissionSetArnSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetSwbexternalserviceDetachcustomermanagedpolicyreferencefrompermissionsetModel.DetachCustomerManagedPolicyReferenceFromPermissionSetHeaders,
        body: 'DetachCustomerManagedPolicyReferenceFromPermissionSetRequest',
        response: {
          200: 'DetachCustomerManagedPolicyReferenceFromPermissionSetResponse',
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
            'Detaches the specified customer managed policy from the specified <a>PermissionSet</a>.',
          operationId: 'DetachCustomerManagedPolicyReferenceFromPermissionSet',
        },
      },
    )
