import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListPermissionSetProvisioningStatusRequestSchema,
  ListPermissionSetProvisioningStatusResponseSchema,
  MaxResultsSchema,
  OperationStatusFilterSchema,
  PermissionSetProvisioningStatusListSchema,
  PermissionSetProvisioningStatusMetadataSchema,
  ResourceNotFoundExceptionSchema,
  StatusValuesSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  UUIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListpermissionsetprovisioningstatusModel } from './model'

export const xAmzTargetSwbexternalserviceListpermissionsetprovisioningstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Date: DateSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListPermissionSetProvisioningStatusRequest: ListPermissionSetProvisioningStatusRequestSchema,
    ListPermissionSetProvisioningStatusResponse: ListPermissionSetProvisioningStatusResponseSchema,
    MaxResults: MaxResultsSchema,
    OperationStatusFilter: OperationStatusFilterSchema,
    PermissionSetProvisioningStatusList: PermissionSetProvisioningStatusListSchema,
    PermissionSetProvisioningStatusMetadata: PermissionSetProvisioningStatusMetadataSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusValues: StatusValuesSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    UUId: UUIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSwbexternalserviceListpermissionsetprovisioningstatusModel.ListPermissionSetProvisioningStatusQuery,
      headers:
        XAmzTargetSwbexternalserviceListpermissionsetprovisioningstatusModel.ListPermissionSetProvisioningStatusHeaders,
      body: 'ListPermissionSetProvisioningStatusRequest',
      response: {
        200: 'ListPermissionSetProvisioningStatusResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists the status of the permission set provisioning requests for a specified IAM Identity Center instance.',
        operationId: 'ListPermissionSetProvisioningStatus',
      },
    },
  )
