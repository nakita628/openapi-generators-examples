import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssessmentNameSchema,
  AssessmentReportDescriptionSchema,
  AssessmentReportMetadataSchema,
  AssessmentReportNameSchema,
  AssessmentReportStatusSchema,
  AssessmentReportsMetadataSchema,
  BooleanSchema,
  InternalServerExceptionSchema,
  ListAssessmentReportsResponseSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  TokenSchema,
  UUIDSchema,
  UsernameSchema,
  ValidateAssessmentReportIntegrityResponseSchema,
  ValidationErrorsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AssessmentreportsModel } from './model'

export const assessmentreports = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssessmentName: AssessmentNameSchema,
    AssessmentReportDescription: AssessmentReportDescriptionSchema,
    AssessmentReportMetadata: AssessmentReportMetadataSchema,
    AssessmentReportName: AssessmentReportNameSchema,
    AssessmentReportStatus: AssessmentReportStatusSchema,
    AssessmentReportsMetadata: AssessmentReportsMetadataSchema,
    Boolean: BooleanSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAssessmentReportsResponse: ListAssessmentReportsResponseSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    Username: UsernameSchema,
    ValidateAssessmentReportIntegrityResponse: ValidateAssessmentReportIntegrityResponseSchema,
    ValidationErrors: ValidationErrorsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/assessmentReports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AssessmentreportsModel.ListAssessmentReportsQuery,
    headers: AssessmentreportsModel.ListAssessmentReportsHeaders,
    response: {
      200: 'ListAssessmentReportsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: ' Returns a list of assessment reports created in Audit Manager. ',
      operationId: 'ListAssessmentReports',
    },
  })
  .post('/assessmentReports/integrity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssessmentreportsModel.ValidateAssessmentReportIntegrityHeaders,
    body: AssessmentreportsModel.ValidateAssessmentReportIntegrityBody,
    response: {
      200: 'ValidateAssessmentReportIntegrityResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Validates the integrity of an assessment report in Audit Manager. ',
      operationId: 'ValidateAssessmentReportIntegrity',
    },
  })
