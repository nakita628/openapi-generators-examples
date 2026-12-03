import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetEnrollmentStatusRequestSchema,
  GetEnrollmentStatusResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LastUpdatedTimestampSchema,
  MemberAccountsEnrolledSchema,
  MissingAuthenticationTokenSchema,
  NumberOfMemberAccountsOptedInSchema,
  ServiceUnavailableExceptionSchema,
  StatusSchema,
  StatusReasonSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComputeoptimizerserviceGetenrollmentstatusModel } from './model'

export const xAmzTargetComputeoptimizerserviceGetenrollmentstatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetEnrollmentStatusRequest: GetEnrollmentStatusRequestSchema,
    GetEnrollmentStatusResponse: GetEnrollmentStatusResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LastUpdatedTimestamp: LastUpdatedTimestampSchema,
    MemberAccountsEnrolled: MemberAccountsEnrolledSchema,
    MissingAuthenticationToken: MissingAuthenticationTokenSchema,
    NumberOfMemberAccountsOptedIn: NumberOfMemberAccountsOptedInSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Status: StatusSchema,
    StatusReason: StatusReasonSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComputeoptimizerserviceGetenrollmentstatusModel.GetEnrollmentStatusHeaders,
    body: 'GetEnrollmentStatusRequest',
    response: {
      200: 'GetEnrollmentStatusResponse',
      480: 'InternalServerException',
      481: 'ServiceUnavailableException',
      482: 'AccessDeniedException',
      483: 'InvalidParameterValueException',
      484: 'MissingAuthenticationToken',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the enrollment (opt in) status of an account to the Compute Optimizer service.</p> <p>If the account is the management account of an organization, this action also confirms the enrollment status of member accounts of the organization. Use the <a>GetEnrollmentStatusesForOrganization</a> action to get detailed information about the enrollment status of member accounts of an organization.</p>',
      operationId: 'GetEnrollmentStatus',
    },
  })
