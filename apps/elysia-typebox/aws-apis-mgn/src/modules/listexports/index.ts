import { Elysia } from 'elysia'
import {
  AccountIDSchema,
  ExportIDSchema,
  ExportStatusSchema,
  ExportTaskSchema,
  ExportTaskSummarySchema,
  ExportsListSchema,
  FloatSchema,
  ISO8601DatetimeStringSchema,
  ListExportsRequestFiltersExportIDsSchema,
  ListExportsResponseSchema,
  PaginationTokenSchema,
  PositiveIntegerSchema,
  S3BucketNameSchema,
  S3KeySchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { ListexportsModel } from './model'

export const listexports = new Elysia()
  .model({
    AccountID: AccountIDSchema,
    ExportID: ExportIDSchema,
    ExportStatus: ExportStatusSchema,
    ExportTask: ExportTaskSchema,
    ExportTaskSummary: ExportTaskSummarySchema,
    ExportsList: ExportsListSchema,
    Float: FloatSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    ListExportsRequestFiltersExportIDs: ListExportsRequestFiltersExportIDsSchema,
    ListExportsResponse: ListExportsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    PositiveInteger: PositiveIntegerSchema,
    S3BucketName: S3BucketNameSchema,
    S3Key: S3KeySchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/ListExports', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListexportsModel.ListExportsQuery,
    headers: ListexportsModel.ListExportsHeaders,
    body: ListexportsModel.ListExportsBody,
    response: { 200: 'ListExportsResponse', 480: 'UninitializedAccountException' },
    detail: { tags: [], description: 'List exports.', operationId: 'ListExports' },
  })
