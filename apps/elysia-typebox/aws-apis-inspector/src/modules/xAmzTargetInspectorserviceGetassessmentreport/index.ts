import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentRunInProgressExceptionSchema,
  GetAssessmentReportRequestSchema,
  GetAssessmentReportResponseSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  ReportFileFormatSchema,
  ReportStatusSchema,
  ReportTypeSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  UnsupportedFeatureExceptionSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceGetassessmentreportModel } from './model'

export const xAmzTargetInspectorserviceGetassessmentreport = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentRunInProgressException: AssessmentRunInProgressExceptionSchema,
    GetAssessmentReportRequest: GetAssessmentReportRequestSchema,
    GetAssessmentReportResponse: GetAssessmentReportResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ReportFileFormat: ReportFileFormatSchema,
    ReportStatus: ReportStatusSchema,
    ReportType: ReportTypeSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    UnsupportedFeatureException: UnsupportedFeatureExceptionSchema,
    Url: UrlSchema,
  })
  .post('/#X-Amz-Target=InspectorService.GetAssessmentReport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceGetassessmentreportModel.GetAssessmentReportHeaders,
    body: 'GetAssessmentReportRequest',
    response: {
      200: 'GetAssessmentReportResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NoSuchEntityException',
      484: 'AssessmentRunInProgressException',
      485: 'UnsupportedFeatureException',
      486: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Produces an assessment report that includes detailed and comprehensive results of a specified assessment run. ',
      operationId: 'GetAssessmentReport',
    },
  })
