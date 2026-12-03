import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountAssignmentOperationStatusSchema,
  DateSchema,
  DescribeAccountAssignmentDeletionStatusRequestSchema,
  DescribeAccountAssignmentDeletionStatusResponseSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  PrincipalIdSchema,
  PrincipalTypeSchema,
  ReasonSchema,
  ResourceNotFoundExceptionSchema,
  StatusValuesSchema,
  TargetIdSchema,
  TargetTypeSchema,
  ThrottlingExceptionSchema,
  UUIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceDescribeaccountassignmentdeletionstatusModel } from './model'

export const xAmzTargetSwbexternalserviceDescribeaccountassignmentdeletionstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountAssignmentOperationStatus: AccountAssignmentOperationStatusSchema,
    Date: DateSchema,
    DescribeAccountAssignmentDeletionStatusRequest:
      DescribeAccountAssignmentDeletionStatusRequestSchema,
    DescribeAccountAssignmentDeletionStatusResponse:
      DescribeAccountAssignmentDeletionStatusResponseSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PrincipalId: PrincipalIdSchema,
    PrincipalType: PrincipalTypeSchema,
    Reason: ReasonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusValues: StatusValuesSchema,
    TargetId: TargetIdSchema,
    TargetType: TargetTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UUId: UUIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceDescribeaccountassignmentdeletionstatusModel.DescribeAccountAssignmentDeletionStatusHeaders,
      body: 'DescribeAccountAssignmentDeletionStatusRequest',
      response: {
        200: 'DescribeAccountAssignmentDeletionStatusResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Describes the status of the assignment deletion request.',
        operationId: 'DescribeAccountAssignmentDeletionStatus',
      },
    },
  )
