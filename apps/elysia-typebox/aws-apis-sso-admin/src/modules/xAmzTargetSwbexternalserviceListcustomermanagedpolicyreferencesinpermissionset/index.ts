import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CustomerManagedPolicyReferenceSchema,
  CustomerManagedPolicyReferenceListSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema,
  ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema,
  ManagedPolicyNameSchema,
  ManagedPolicyPathSchema,
  MaxResultsSchema,
  PermissionSetArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListcustomermanagedpolicyreferencesinpermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceListcustomermanagedpolicyreferencesinpermissionset =
  new Elysia()
    .model({
      AccessDeniedException: AccessDeniedExceptionSchema,
      CustomerManagedPolicyReference: CustomerManagedPolicyReferenceSchema,
      CustomerManagedPolicyReferenceList: CustomerManagedPolicyReferenceListSchema,
      InstanceArn: InstanceArnSchema,
      InternalServerException: InternalServerExceptionSchema,
      ListCustomerManagedPolicyReferencesInPermissionSetRequest:
        ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema,
      ListCustomerManagedPolicyReferencesInPermissionSetResponse:
        ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema,
      ManagedPolicyName: ManagedPolicyNameSchema,
      ManagedPolicyPath: ManagedPolicyPathSchema,
      MaxResults: MaxResultsSchema,
      PermissionSetArn: PermissionSetArnSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ThrottlingException: ThrottlingExceptionSchema,
      Token: TokenSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetSwbexternalserviceListcustomermanagedpolicyreferencesinpermissionsetModel.ListCustomerManagedPolicyReferencesInPermissionSetQuery,
        headers:
          XAmzTargetSwbexternalserviceListcustomermanagedpolicyreferencesinpermissionsetModel.ListCustomerManagedPolicyReferencesInPermissionSetHeaders,
        body: 'ListCustomerManagedPolicyReferencesInPermissionSetRequest',
        response: {
          200: 'ListCustomerManagedPolicyReferencesInPermissionSetResponse',
          480: 'ResourceNotFoundException',
          481: 'InternalServerException',
          482: 'ThrottlingException',
          483: 'ValidationException',
          484: 'AccessDeniedException',
        },
        detail: {
          tags: [],
          description:
            'Lists all customer managed policies attached to a specified <a>PermissionSet</a>.',
          operationId: 'ListCustomerManagedPolicyReferencesInPermissionSet',
        },
      },
    )
