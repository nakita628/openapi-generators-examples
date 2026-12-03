import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CustomerManagedPolicyReferenceSchema,
  GetPermissionsBoundaryForPermissionSetRequestSchema,
  GetPermissionsBoundaryForPermissionSetResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ManagedPolicyArnSchema,
  ManagedPolicyNameSchema,
  ManagedPolicyPathSchema,
  PermissionSetArnSchema,
  PermissionsBoundarySchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceGetpermissionsboundaryforpermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceGetpermissionsboundaryforpermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CustomerManagedPolicyReference: CustomerManagedPolicyReferenceSchema,
    GetPermissionsBoundaryForPermissionSetRequest:
      GetPermissionsBoundaryForPermissionSetRequestSchema,
    GetPermissionsBoundaryForPermissionSetResponse:
      GetPermissionsBoundaryForPermissionSetResponseSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ManagedPolicyArn: ManagedPolicyArnSchema,
    ManagedPolicyName: ManagedPolicyNameSchema,
    ManagedPolicyPath: ManagedPolicyPathSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionsBoundary: PermissionsBoundarySchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceGetpermissionsboundaryforpermissionsetModel.GetPermissionsBoundaryForPermissionSetHeaders,
      body: 'GetPermissionsBoundaryForPermissionSetRequest',
      response: {
        200: 'GetPermissionsBoundaryForPermissionSetResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Obtains the permissions boundary for a specified <a>PermissionSet</a>.',
        operationId: 'GetPermissionsBoundaryForPermissionSet',
      },
    },
  )
