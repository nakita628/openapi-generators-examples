import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AssessmentFrameworkShareRequestSchema,
  AssessmentFrameworkShareRequestListSchema,
  ComplianceTypeSchema,
  FrameworkDescriptionSchema,
  FrameworkNameSchema,
  InternalServerExceptionSchema,
  ListAssessmentFrameworkShareRequestsResponseSchema,
  NullableIntegerSchema,
  RegionSchema,
  ShareRequestCommentSchema,
  ShareRequestStatusSchema,
  TimestampSchema,
  TokenSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AssessmentframeworksharerequestsRequesttypeModel } from './model'

export const assessmentframeworksharerequestsRequesttype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AssessmentFrameworkShareRequest: AssessmentFrameworkShareRequestSchema,
    AssessmentFrameworkShareRequestList: AssessmentFrameworkShareRequestListSchema,
    ComplianceType: ComplianceTypeSchema,
    FrameworkDescription: FrameworkDescriptionSchema,
    FrameworkName: FrameworkNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAssessmentFrameworkShareRequestsResponse:
      ListAssessmentFrameworkShareRequestsResponseSchema,
    NullableInteger: NullableIntegerSchema,
    Region: RegionSchema,
    ShareRequestComment: ShareRequestCommentSchema,
    ShareRequestStatus: ShareRequestStatusSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/assessmentFrameworkShareRequests#requestType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      AssessmentframeworksharerequestsRequesttypeModel.ListAssessmentFrameworkShareRequestsQuery,
    headers:
      AssessmentframeworksharerequestsRequesttypeModel.ListAssessmentFrameworkShareRequestsHeaders,
    response: {
      200: 'ListAssessmentFrameworkShareRequestsResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of sent or received share requests for custom frameworks in Audit Manager. ',
      operationId: 'ListAssessmentFrameworkShareRequests',
    },
  })
