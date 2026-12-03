import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountAssignmentOperationStatusSchema,
  ConflictExceptionSchema,
  DateSchema,
  DeleteAccountAssignmentRequestSchema,
  DeleteAccountAssignmentResponseSchema,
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
import { XAmzTargetSwbexternalserviceDeleteaccountassignmentModel } from './model'

export const xAmzTargetSwbexternalserviceDeleteaccountassignment = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountAssignmentOperationStatus: AccountAssignmentOperationStatusSchema,
    ConflictException: ConflictExceptionSchema,
    Date: DateSchema,
    DeleteAccountAssignmentRequest: DeleteAccountAssignmentRequestSchema,
    DeleteAccountAssignmentResponse: DeleteAccountAssignmentResponseSchema,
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
  .post('/#X-Amz-Target=SWBExternalService.DeleteAccountAssignment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSwbexternalserviceDeleteaccountassignmentModel.DeleteAccountAssignmentHeaders,
    body: 'DeleteAccountAssignmentRequest',
    response: {
      200: 'DeleteAccountAssignmentResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a principal's access from a specified AWS account using a specified permission set.</p> <note> <p>After a successful response, call <code>DescribeAccountAssignmentCreationStatus</code> to describe the status of an assignment deletion request.</p> </note>",
      operationId: 'DeleteAccountAssignment',
    },
  })
