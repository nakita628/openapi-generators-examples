import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountAssignmentOperationStatusListSchema,
  AccountAssignmentOperationStatusMetadataSchema,
  DateSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListAccountAssignmentCreationStatusRequestSchema,
  ListAccountAssignmentCreationStatusResponseSchema,
  MaxResultsSchema,
  OperationStatusFilterSchema,
  ResourceNotFoundExceptionSchema,
  StatusValuesSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  UUIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListaccountassignmentcreationstatusModel } from './model'

export const xAmzTargetSwbexternalserviceListaccountassignmentcreationstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountAssignmentOperationStatusList: AccountAssignmentOperationStatusListSchema,
    AccountAssignmentOperationStatusMetadata: AccountAssignmentOperationStatusMetadataSchema,
    Date: DateSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAccountAssignmentCreationStatusRequest: ListAccountAssignmentCreationStatusRequestSchema,
    ListAccountAssignmentCreationStatusResponse: ListAccountAssignmentCreationStatusResponseSchema,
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
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSwbexternalserviceListaccountassignmentcreationstatusModel.ListAccountAssignmentCreationStatusQuery,
      headers:
        XAmzTargetSwbexternalserviceListaccountassignmentcreationstatusModel.ListAccountAssignmentCreationStatusHeaders,
      body: 'ListAccountAssignmentCreationStatusRequest',
      response: {
        200: 'ListAccountAssignmentCreationStatusResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists the status of the AWS account assignment creation requests for a specified IAM Identity Center instance.',
        operationId: 'ListAccountAssignmentCreationStatus',
      },
    },
  )
