import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountAssignmentOperationStatusSchema,
  DateSchema,
  DescribeAccountAssignmentCreationStatusRequestSchema,
  DescribeAccountAssignmentCreationStatusResponseSchema,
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
import { XAmzTargetSwbexternalserviceDescribeaccountassignmentcreationstatusModel } from './model'

export const xAmzTargetSwbexternalserviceDescribeaccountassignmentcreationstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountAssignmentOperationStatus: AccountAssignmentOperationStatusSchema,
    Date: DateSchema,
    DescribeAccountAssignmentCreationStatusRequest:
      DescribeAccountAssignmentCreationStatusRequestSchema,
    DescribeAccountAssignmentCreationStatusResponse:
      DescribeAccountAssignmentCreationStatusResponseSchema,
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
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSwbexternalserviceDescribeaccountassignmentcreationstatusModel.DescribeAccountAssignmentCreationStatusHeaders,
      body: 'DescribeAccountAssignmentCreationStatusRequest',
      response: {
        200: 'DescribeAccountAssignmentCreationStatusResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Describes the status of the assignment creation request.',
        operationId: 'DescribeAccountAssignmentCreationStatus',
      },
    },
  )
