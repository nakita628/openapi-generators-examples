import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AssessmentFrameworkShareRequestSchema,
  ComplianceTypeSchema,
  FrameworkDescriptionSchema,
  FrameworkNameSchema,
  InternalServerExceptionSchema,
  NullableIntegerSchema,
  RegionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ShareRequestCommentSchema,
  ShareRequestStatusSchema,
  TimestampSchema,
  UUIDSchema,
  UpdateAssessmentFrameworkShareResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AssessmentframeworksharerequestsModel } from './model'

export const assessmentframeworksharerequests = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    AssessmentFrameworkShareRequest: AssessmentFrameworkShareRequestSchema,
    ComplianceType: ComplianceTypeSchema,
    FrameworkDescription: FrameworkDescriptionSchema,
    FrameworkName: FrameworkNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    NullableInteger: NullableIntegerSchema,
    Region: RegionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ShareRequestComment: ShareRequestCommentSchema,
    ShareRequestStatus: ShareRequestStatusSchema,
    Timestamp: TimestampSchema,
    UUID: UUIDSchema,
    UpdateAssessmentFrameworkShareResponse: UpdateAssessmentFrameworkShareResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .put('/assessmentFrameworkShareRequests/:requestId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AssessmentframeworksharerequestsModel.UpdateAssessmentFrameworkShareParams,
    headers: AssessmentframeworksharerequestsModel.UpdateAssessmentFrameworkShareHeaders,
    body: AssessmentframeworksharerequestsModel.UpdateAssessmentFrameworkShareBody,
    response: {
      200: 'UpdateAssessmentFrameworkShareResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description: ' Updates a share request for a custom framework in Audit Manager. ',
      operationId: 'UpdateAssessmentFrameworkShare',
    },
  })
