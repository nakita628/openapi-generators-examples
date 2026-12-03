import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetInlinePolicyForPermissionSetRequestSchema,
  GetInlinePolicyForPermissionSetResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  PermissionSetPolicyDocumentSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceGetinlinepolicyforpermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceGetinlinepolicyforpermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetInlinePolicyForPermissionSetRequest: GetInlinePolicyForPermissionSetRequestSchema,
    GetInlinePolicyForPermissionSetResponse: GetInlinePolicyForPermissionSetResponseSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionSetPolicyDocument: PermissionSetPolicyDocumentSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceGetinlinepolicyforpermissionsetModel.GetInlinePolicyForPermissionSetHeaders,
      body: 'GetInlinePolicyForPermissionSetRequest',
      response: {
        200: 'GetInlinePolicyForPermissionSetResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Obtains the inline policy assigned to the permission set.',
        operationId: 'GetInlinePolicyForPermissionSet',
      },
    },
  )
