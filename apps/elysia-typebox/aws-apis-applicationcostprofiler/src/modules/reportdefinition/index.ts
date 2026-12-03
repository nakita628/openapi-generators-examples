import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteReportDefinitionResultSchema,
  FormatSchema,
  GetReportDefinitionResultSchema,
  InternalServerExceptionSchema,
  ListReportDefinitionsResultSchema,
  PutReportDefinitionResultSchema,
  ReportDefinitionSchema,
  ReportDefinitionListSchema,
  ReportDescriptionSchema,
  ReportFrequencySchema,
  ReportIdSchema,
  S3BucketSchema,
  S3LocationSchema,
  S3PrefixSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TokenSchema,
  UpdateReportDefinitionResultSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ReportdefinitionModel } from './model'

export const reportdefinition = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteReportDefinitionResult: DeleteReportDefinitionResultSchema,
    Format: FormatSchema,
    GetReportDefinitionResult: GetReportDefinitionResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListReportDefinitionsResult: ListReportDefinitionsResultSchema,
    PutReportDefinitionResult: PutReportDefinitionResultSchema,
    ReportDefinition: ReportDefinitionSchema,
    ReportDefinitionList: ReportDefinitionListSchema,
    ReportDescription: ReportDescriptionSchema,
    ReportFrequency: ReportFrequencySchema,
    ReportId: ReportIdSchema,
    S3Bucket: S3BucketSchema,
    S3Location: S3LocationSchema,
    S3Prefix: S3PrefixSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UpdateReportDefinitionResult: UpdateReportDefinitionResultSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/reportDefinition/:reportId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportdefinitionModel.GetReportDefinitionParams,
    headers: ReportdefinitionModel.GetReportDefinitionHeaders,
    response: {
      200: 'GetReportDefinitionResult',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the definition of a report already configured in AWS Application Cost Profiler.',
      operationId: 'GetReportDefinition',
    },
  })
  .put('/reportDefinition/:reportId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReportdefinitionModel.UpdateReportDefinitionParams,
    headers: ReportdefinitionModel.UpdateReportDefinitionHeaders,
    body: ReportdefinitionModel.UpdateReportDefinitionBody,
    response: {
      200: 'UpdateReportDefinitionResult',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Updates existing report in AWS Application Cost Profiler.',
      operationId: 'UpdateReportDefinition',
    },
  })
  .delete('/reportDefinition/:reportId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReportdefinitionModel.DeleteReportDefinitionParams,
    headers: ReportdefinitionModel.DeleteReportDefinitionHeaders,
    response: {
      200: 'DeleteReportDefinitionResult',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified report definition in AWS Application Cost Profiler. This stops the report from being generated.',
      operationId: 'DeleteReportDefinition',
    },
  })
  .get('/reportDefinition', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReportdefinitionModel.ListReportDefinitionsQuery,
    headers: ReportdefinitionModel.ListReportDefinitionsHeaders,
    response: {
      200: 'ListReportDefinitionsResult',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a list of all reports and their configurations for your AWS account.</p> <p>The maximum number of reports is one.</p>',
      operationId: 'ListReportDefinitions',
    },
  })
  .post('/reportDefinition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReportdefinitionModel.PutReportDefinitionHeaders,
    body: ReportdefinitionModel.PutReportDefinitionBody,
    response: {
      200: 'PutReportDefinitionResult',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
      484: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description: 'Creates the report definition for a report in Application Cost Profiler.',
      operationId: 'PutReportDefinition',
    },
  })
