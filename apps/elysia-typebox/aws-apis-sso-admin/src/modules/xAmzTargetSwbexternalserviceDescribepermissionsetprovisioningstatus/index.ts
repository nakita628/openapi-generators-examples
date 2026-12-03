import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  DateSchema,
  DescribePermissionSetProvisioningStatusRequestSchema,
  DescribePermissionSetProvisioningStatusResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  PermissionSetProvisioningStatusSchema,
  ReasonSchema,
  ResourceNotFoundExceptionSchema,
  StatusValuesSchema,
  ThrottlingExceptionSchema,
  UUIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDescribepermissionsetprovisioningstatusModel } from './model'

export const xAmzTargetSwbexternalserviceDescribepermissionsetprovisioningstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    Date: DateSchema,
    DescribePermissionSetProvisioningStatusRequest:
      DescribePermissionSetProvisioningStatusRequestSchema,
    DescribePermissionSetProvisioningStatusResponse:
      DescribePermissionSetProvisioningStatusResponseSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PermissionSetProvisioningStatus: PermissionSetProvisioningStatusSchema,
    Reason: ReasonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusValues: StatusValuesSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UUId: UUIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceDescribepermissionsetprovisioningstatusModel.DescribePermissionSetProvisioningStatusHeaders,
      body: 'DescribePermissionSetProvisioningStatusRequest',
      response: {
        200: 'DescribePermissionSetProvisioningStatusResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Describes the status for the given permission set provisioning request.',
        operationId: 'DescribePermissionSetProvisioningStatus',
      },
    },
  )
