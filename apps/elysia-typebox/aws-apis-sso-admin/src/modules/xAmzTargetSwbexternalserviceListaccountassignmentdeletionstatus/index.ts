import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountAssignmentOperationStatusListSchema,
  AccountAssignmentOperationStatusMetadataSchema,
  DateSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListAccountAssignmentDeletionStatusRequestSchema,
  ListAccountAssignmentDeletionStatusResponseSchema,
  MaxResultsSchema,
  OperationStatusFilterSchema,
  ResourceNotFoundExceptionSchema,
  StatusValuesSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  UUIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListaccountassignmentdeletionstatusModel } from './model'

export const xAmzTargetSwbexternalserviceListaccountassignmentdeletionstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountAssignmentOperationStatusList: AccountAssignmentOperationStatusListSchema,
    AccountAssignmentOperationStatusMetadata: AccountAssignmentOperationStatusMetadataSchema,
    Date: DateSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAccountAssignmentDeletionStatusRequest: ListAccountAssignmentDeletionStatusRequestSchema,
    ListAccountAssignmentDeletionStatusResponse: ListAccountAssignmentDeletionStatusResponseSchema,
    MaxResults: MaxResultsSchema,
    OperationStatusFilter: OperationStatusFilterSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusValues: StatusValuesSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    UUId: UUIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSwbexternalserviceListaccountassignmentdeletionstatusModel.ListAccountAssignmentDeletionStatusQuery,
      headers:
        XAmzTargetSwbexternalserviceListaccountassignmentdeletionstatusModel.ListAccountAssignmentDeletionStatusHeaders,
      body: 'ListAccountAssignmentDeletionStatusRequest',
      response: {
        200: 'ListAccountAssignmentDeletionStatusResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists the status of the AWS account assignment deletion requests for a specified IAM Identity Center instance.',
        operationId: 'ListAccountAssignmentDeletionStatus',
      },
    },
  )
