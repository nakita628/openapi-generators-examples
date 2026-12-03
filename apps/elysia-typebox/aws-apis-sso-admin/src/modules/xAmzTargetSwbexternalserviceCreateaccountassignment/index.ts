import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountAssignmentOperationStatusSchema,
  ConflictExceptionSchema,
  CreateAccountAssignmentRequestSchema,
  CreateAccountAssignmentResponseSchema,
  DateSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  PermissionSetArnSchema,
  PrincipalIdSchema,
  PrincipalTypeSchema,
  ReasonSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StatusValuesSchema,
  TargetIdSchema,
  TargetTypeSchema,
  ThrottlingExceptionSchema,
  UUIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceCreateaccountassignmentModel } from './model'

export const xAmzTargetSwbexternalserviceCreateaccountassignment = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountAssignmentOperationStatus: AccountAssignmentOperationStatusSchema,
    ConflictException: ConflictExceptionSchema,
    CreateAccountAssignmentRequest: CreateAccountAssignmentRequestSchema,
    CreateAccountAssignmentResponse: CreateAccountAssignmentResponseSchema,
    Date: DateSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PrincipalId: PrincipalIdSchema,
    PrincipalType: PrincipalTypeSchema,
    Reason: ReasonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StatusValues: StatusValuesSchema,
    TargetId: TargetIdSchema,
    TargetType: TargetTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UUId: UUIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SWBExternalService.CreateAccountAssignment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSwbexternalserviceCreateaccountassignmentModel.CreateAccountAssignmentHeaders,
    body: 'CreateAccountAssignmentRequest',
    response: {
      200: 'CreateAccountAssignmentResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'ThrottlingException',
      484: 'ValidationException',
      485: 'AccessDeniedException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Assigns access to a principal for a specified AWS account using a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note> <note> <p>As part of a successful <code>CreateAccountAssignment</code> call, the specified permission set will automatically be provisioned to the account in the form of an IAM policy. That policy is attached to the IAM role created in IAM Identity Center. If the permission set is subsequently updated, the corresponding IAM policies attached to roles in your accounts will not be updated automatically. In this case, you must call <code> <a>ProvisionPermissionSet</a> </code> to make these updates.</p> </note> <note> <p> After a successful response, call <code>DescribeAccountAssignmentCreationStatus</code> to describe the status of an assignment creation request. </p> </note>',
      operationId: 'CreateAccountAssignment',
    },
  })
