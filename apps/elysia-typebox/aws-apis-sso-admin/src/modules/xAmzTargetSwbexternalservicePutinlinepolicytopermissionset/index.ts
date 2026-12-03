import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  PermissionSetPolicyDocumentSchema,
  PutInlinePolicyToPermissionSetRequestSchema,
  PutInlinePolicyToPermissionSetResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalservicePutinlinepolicytopermissionsetModel } from './model'

export const xAmzTargetSwbexternalservicePutinlinepolicytopermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionSetPolicyDocument: PermissionSetPolicyDocumentSchema,
    PutInlinePolicyToPermissionSetRequest: PutInlinePolicyToPermissionSetRequestSchema,
    PutInlinePolicyToPermissionSetResponse: PutInlinePolicyToPermissionSetResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalservicePutinlinepolicytopermissionsetModel.PutInlinePolicyToPermissionSetHeaders,
      body: 'PutInlinePolicyToPermissionSetRequest',
      response: {
        200: 'PutInlinePolicyToPermissionSetResponse',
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
          '<p>Attaches an inline policy to a permission set.</p> <note> <p>If the permission set is already referenced by one or more account assignments, you will need to call <code> <a>ProvisionPermissionSet</a> </code> after this action to apply the corresponding IAM policy updates to all assigned accounts.</p> </note>',
        operationId: 'PutInlinePolicyToPermissionSet',
      },
    },
  )
