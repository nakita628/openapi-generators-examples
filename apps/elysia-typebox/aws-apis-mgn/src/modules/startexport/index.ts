import { Elysia } from 'elysia'
import {
  AccountIDSchema,
  ExportIDSchema,
  ExportStatusSchema,
  ExportTaskSchema,
  ExportTaskSummarySchema,
  FloatSchema,
  ISO8601DatetimeStringSchema,
  PositiveIntegerSchema,
  S3BucketNameSchema,
  S3KeySchema,
  ServiceQuotaExceededExceptionSchema,
  StartExportResponseSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { StartexportModel } from './model'

export const startexport = new Elysia()
  .model({
    AccountID: AccountIDSchema,
    ExportID: ExportIDSchema,
    ExportStatus: ExportStatusSchema,
    ExportTask: ExportTaskSchema,
    ExportTaskSummary: ExportTaskSummarySchema,
    Float: FloatSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    PositiveInteger: PositiveIntegerSchema,
    S3BucketName: S3BucketNameSchema,
    S3Key: S3KeySchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StartExportResponse: StartExportResponseSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/StartExport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StartexportModel.StartExportHeaders,
    body: StartexportModel.StartExportBody,
    response: {
      202: 'StartExportResponse',
      480: 'UninitializedAccountException',
      481: 'ValidationException',
      482: 'ServiceQuotaExceededException',
    },
    detail: { tags: [], description: 'Start export.', operationId: 'StartExport' },
  })
