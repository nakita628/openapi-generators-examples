import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountAssignmentSchema,
  AccountAssignmentListSchema,
  AccountIdSchema,
  InstanceArnSchema,
  InternalServerExceptionSchema,
  ListAccountAssignmentsRequestSchema,
  ListAccountAssignmentsResponseSchema,
  MaxResultsSchema,
  PermissionSetArnSchema,
  PrincipalIdSchema,
  PrincipalTypeSchema,
  ResourceNotFoundExceptionSchema,
  TargetIdSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSwbexternalserviceListaccountassignmentsModel } from './model'

export const xAmzTargetSwbexternalserviceListaccountassignments = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountAssignment: AccountAssignmentSchema,
    AccountAssignmentList: AccountAssignmentListSchema,
    AccountId: AccountIdSchema,
    InstanceArn: InstanceArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAccountAssignmentsRequest: ListAccountAssignmentsRequestSchema,
    ListAccountAssignmentsResponse: ListAccountAssignmentsResponseSchema,
    MaxResults: MaxResultsSchema,
    PermissionSetArn: PermissionSetArnSchema,
    PrincipalId: PrincipalIdSchema,
    PrincipalType: PrincipalTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TargetId: TargetIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignments',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetSwbexternalserviceListaccountassignmentsModel.ListAccountAssignmentsQuery,
      headers:
        XAmzTargetSwbexternalserviceListaccountassignmentsModel.ListAccountAssignmentsHeaders,
      body: 'ListAccountAssignmentsRequest',
      response: {
        200: 'ListAccountAssignmentsResponse',
        480: 'ResourceNotFoundException',
        481: 'InternalServerException',
        482: 'ThrottlingException',
        483: 'ValidationException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Lists the assignee of the specified AWS account with the specified permission set.',
        operationId: 'ListAccountAssignments',
      },
    },
  )
