import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AttachManagedPolicyToPermissionSetRequestSchema,
  AttachManagedPolicyToPermissionSetResponseSchema,
  ConflictExceptionSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ManagedPolicyArnSchema,
  PermissionSetArnSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceAttachmanagedpolicytopermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceAttachmanagedpolicytopermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AttachManagedPolicyToPermissionSetRequest: AttachManagedPolicyToPermissionSetRequestSchema,
    AttachManagedPolicyToPermissionSetResponse: AttachManagedPolicyToPermissionSetResponseSchema,
    ConflictException: ConflictExceptionSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ManagedPolicyArn: ManagedPolicyArnSchema,
    PermissionSetArn: PermissionSetArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceAttachmanagedpolicytopermissionsetModel.AttachManagedPolicyToPermissionSetHeaders,
      body: 'AttachManagedPolicyToPermissionSetRequest',
      response: {
        200: 'AttachManagedPolicyToPermissionSetResponse',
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
          '<p>Attaches an AWS managed policy ARN to a permission set.</p> <note> <p>If the permission set is already referenced by one or more account assignments, you will need to call <code> <a>ProvisionPermissionSet</a> </code> after this operation. Calling <code>ProvisionPermissionSet</code> applies the corresponding IAM policy updates to all assigned accounts.</p> </note>',
        operationId: 'AttachManagedPolicyToPermissionSet',
      },
    },
  )
