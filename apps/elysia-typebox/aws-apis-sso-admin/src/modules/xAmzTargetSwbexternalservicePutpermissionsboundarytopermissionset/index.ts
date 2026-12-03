import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CustomerManagedPolicyReferenceSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ManagedPolicyArnSchema,
  ManagedPolicyNameSchema,
  ManagedPolicyPathSchema,
  PermissionSetArnSchema,
  PermissionsBoundarySchema,
  PutPermissionsBoundaryToPermissionSetRequestSchema,
  PutPermissionsBoundaryToPermissionSetResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalservicePutpermissionsboundarytopermissionsetModel } from './model'

export const xAmzTargetSwbexternalservicePutpermissionsboundarytopermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CustomerManagedPolicyReference: CustomerManagedPolicyReferenceSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ManagedPolicyArn: ManagedPolicyArnSchema,
    ManagedPolicyName: ManagedPolicyNameSchema,
    ManagedPolicyPath: ManagedPolicyPathSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionsBoundary: PermissionsBoundarySchema,
    PutPermissionsBoundaryToPermissionSetRequest:
      PutPermissionsBoundaryToPermissionSetRequestSchema,
    PutPermissionsBoundaryToPermissionSetResponse:
      PutPermissionsBoundaryToPermissionSetResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalservicePutpermissionsboundarytopermissionsetModel.PutPermissionsBoundaryToPermissionSetHeaders,
      body: 'PutPermissionsBoundaryToPermissionSetRequest',
      response: {
        200: 'PutPermissionsBoundaryToPermissionSetResponse',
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
          'Attaches an AWS managed or customer managed policy to the specified <a>PermissionSet</a> as a permissions boundary.',
        operationId: 'PutPermissionsBoundaryToPermissionSet',
      },
    },
  )
