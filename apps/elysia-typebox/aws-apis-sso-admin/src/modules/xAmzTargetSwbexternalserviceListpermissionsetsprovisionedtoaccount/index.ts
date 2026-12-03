import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListPermissionSetsProvisionedToAccountRequestSchema,
  ListPermissionSetsProvisionedToAccountResponseSchema,
  MaxResultsSchema,
  PermissionSetArnSchema,
  PermissionSetListSchema,
  ProvisioningStatusSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListpermissionsetsprovisionedtoaccountModel } from './model'

export const xAmzTargetSwbexternalserviceListpermissionsetsprovisionedtoaccount = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPermissionSetsProvisionedToAccountRequest:
      ListPermissionSetsProvisionedToAccountRequestSchema,
    ListPermissionSetsProvisionedToAccountResponse:
      ListPermissionSetsProvisionedToAccountResponseSchema,
    MaxResults: MaxResultsSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionSetList: PermissionSetListSchema,
    ProvisioningStatus: ProvisioningStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSwbexternalserviceListpermissionsetsprovisionedtoaccountModel.ListPermissionSetsProvisionedToAccountQuery,
      headers:
        XAmzTargetSwbexternalserviceListpermissionsetsprovisionedtoaccountModel.ListPermissionSetsProvisionedToAccountHeaders,
      body: 'ListPermissionSetsProvisionedToAccountRequest',
      response: {
        200: 'ListPermissionSetsProvisionedToAccountResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists all the permission sets that are provisioned to a specified AWS account.',
        operationId: 'ListPermissionSetsProvisionedToAccount',
      },
    },
  )
