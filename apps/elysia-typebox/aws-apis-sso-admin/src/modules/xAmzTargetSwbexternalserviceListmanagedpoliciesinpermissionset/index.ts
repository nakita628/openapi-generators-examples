import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AttachedManagedPolicySchema,
  AttachedManagedPolicyListSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListManagedPoliciesInPermissionSetRequestSchema,
  ListManagedPoliciesInPermissionSetResponseSchema,
  ManagedPolicyArnSchema,
  MaxResultsSchema,
  NameSchema,
  PermissionSetArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListmanagedpoliciesinpermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceListmanagedpoliciesinpermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AttachedManagedPolicy: AttachedManagedPolicySchema,
    AttachedManagedPolicyList: AttachedManagedPolicyListSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListManagedPoliciesInPermissionSetRequest: ListManagedPoliciesInPermissionSetRequestSchema,
    ListManagedPoliciesInPermissionSetResponse: ListManagedPoliciesInPermissionSetResponseSchema,
    ManagedPolicyArn: ManagedPolicyArnSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    PermissionSetArn: PermissionSetArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSwbexternalserviceListmanagedpoliciesinpermissionsetModel.ListManagedPoliciesInPermissionSetQuery,
      headers:
        XAmzTargetSwbexternalserviceListmanagedpoliciesinpermissionsetModel.ListManagedPoliciesInPermissionSetHeaders,
      body: 'ListManagedPoliciesInPermissionSetRequest',
      response: {
        200: 'ListManagedPoliciesInPermissionSetResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Lists the AWS managed policy that is attached to a specified permission set.',
        operationId: 'ListManagedPoliciesInPermissionSet',
      },
    },
  )
