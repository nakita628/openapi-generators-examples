import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountEnrollmentStatusSchema,
  AccountEnrollmentStatusesSchema,
  AccountIdSchema,
  EnrollmentFilterSchema,
  EnrollmentFilterNameSchema,
  EnrollmentFiltersSchema,
  FilterValueSchema,
  FilterValuesSchema,
  GetEnrollmentStatusesForOrganizationRequestSchema,
  GetEnrollmentStatusesForOrganizationResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LastUpdatedTimestampSchema,
  MaxResultsSchema,
  MissingAuthenticationTokenSchema,
  NextTokenSchema,
  ServiceUnavailableExceptionSchema,
  StatusSchema,
  StatusReasonSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComputeoptimizerserviceGetenrollmentstatusesfororganizationModel } from './model'

export const xAmzTargetComputeoptimizerserviceGetenrollmentstatusesfororganization = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountEnrollmentStatus: AccountEnrollmentStatusSchema,
    AccountEnrollmentStatuses: AccountEnrollmentStatusesSchema,
    AccountId: AccountIdSchema,
    EnrollmentFilter: EnrollmentFilterSchema,
    EnrollmentFilterName: EnrollmentFilterNameSchema,
    EnrollmentFilters: EnrollmentFiltersSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    GetEnrollmentStatusesForOrganizationRequest: GetEnrollmentStatusesForOrganizationRequestSchema,
    GetEnrollmentStatusesForOrganizationResponse:
      GetEnrollmentStatusesForOrganizationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LastUpdatedTimestamp: LastUpdatedTimestampSchema,
    MaxResults: MaxResultsSchema,
    MissingAuthenticationToken: MissingAuthenticationTokenSchema,
    NextToken: NextTokenSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Status: StatusSchema,
    StatusReason: StatusReasonSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComputeoptimizerserviceGetenrollmentstatusesfororganizationModel.GetEnrollmentStatusesForOrganizationQuery,
      headers:
        XAmzTargetComputeoptimizerserviceGetenrollmentstatusesfororganizationModel.GetEnrollmentStatusesForOrganizationHeaders,
      body: 'GetEnrollmentStatusesForOrganizationRequest',
      response: {
        200: 'GetEnrollmentStatusesForOrganizationResponse',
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
          '<p>Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if your account is an organization management account.</p> <p>To get the enrollment status of standalone accounts, use the <a>GetEnrollmentStatus</a> action.</p>',
        operationId: 'GetEnrollmentStatusesForOrganization',
      },
    },
  )
