import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AssessmentFrameworkMetadataSchema,
  AuditManagerArnSchema,
  ComplianceTypeSchema,
  ControlSetsCountSchema,
  ControlsCountSchema,
  FilenameSchema,
  FrameworkDescriptionSchema,
  FrameworkMetadataListSchema,
  FrameworkNameSchema,
  FrameworkTypeSchema,
  InternalServerExceptionSchema,
  ListAssessmentFrameworksResponseSchema,
  TimestampSchema,
  TokenSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AssessmentframeworksFrameworktypeModel } from './model'

export const assessmentframeworksFrameworktype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AssessmentFrameworkMetadata: AssessmentFrameworkMetadataSchema,
    AuditManagerArn: AuditManagerArnSchema,
    ComplianceType: ComplianceTypeSchema,
    ControlSetsCount: ControlSetsCountSchema,
    ControlsCount: ControlsCountSchema,
    Filename: FilenameSchema,
    FrameworkDescription: FrameworkDescriptionSchema,
    FrameworkMetadataList: FrameworkMetadataListSchema,
    FrameworkName: FrameworkNameSchema,
    FrameworkType: FrameworkTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAssessmentFrameworksResponse: ListAssessmentFrameworksResponseSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/assessmentFrameworks#frameworkType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AssessmentframeworksFrameworktypeModel.ListAssessmentFrameworksQuery,
    headers: AssessmentframeworksFrameworktypeModel.ListAssessmentFrameworksHeaders,
    response: {
      200: 'ListAssessmentFrameworksResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of the frameworks that are available in the Audit Manager framework library. ',
      operationId: 'ListAssessmentFrameworks',
    },
  })
