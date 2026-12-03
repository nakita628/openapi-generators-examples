import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AccountListSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListAccountsForProvisionedPermissionSetRequestSchema,
  ListAccountsForProvisionedPermissionSetResponseSchema,
  MaxResultsSchema,
  PermissionSetArnSchema,
  ProvisioningStatusSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListaccountsforprovisionedpermissionsetModel } from './model'

export const xAmzTargetSwbexternalserviceListaccountsforprovisionedpermissionset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AccountList: AccountListSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAccountsForProvisionedPermissionSetRequest:
      ListAccountsForProvisionedPermissionSetRequestSchema,
    ListAccountsForProvisionedPermissionSetResponse:
      ListAccountsForProvisionedPermissionSetResponseSchema,
    MaxResults: MaxResultsSchema,
    PermissionSetArn: PermissionSetArnSchema,
    ProvisioningStatus: ProvisioningStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSwbexternalserviceListaccountsforprovisionedpermissionsetModel.ListAccountsForProvisionedPermissionSetQuery,
      headers:
        XAmzTargetSwbexternalserviceListaccountsforprovisionedpermissionsetModel.ListAccountsForProvisionedPermissionSetHeaders,
      body: 'ListAccountsForProvisionedPermissionSetRequest',
      response: {
        200: 'ListAccountsForProvisionedPermissionSetResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists all the AWS accounts where the specified permission set is provisioned.',
        operationId: 'ListAccountsForProvisionedPermissionSet',
      },
    },
  )
