import { Elysia } from 'elysia'
import {
  AccountIDSchema,
  FloatSchema,
  ISO8601DatetimeStringSchema,
  ImportIDSchema,
  ImportIDsFilterSchema,
  ImportListSchema,
  ImportStatusSchema,
  ImportTaskSchema,
  ImportTaskSummarySchema,
  ImportTaskSummaryApplicationsSchema,
  ImportTaskSummaryServersSchema,
  ImportTaskSummaryWavesSchema,
  ListImportsResponseSchema,
  PaginationTokenSchema,
  PositiveIntegerSchema,
  S3BucketNameSchema,
  S3BucketSourceSchema,
  S3KeySchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListimportsModel } from './model'

export const listimports = new Elysia()
  .model({
    AccountID: AccountIDSchema,
    Float: FloatSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    ImportID: ImportIDSchema,
    ImportIDsFilter: ImportIDsFilterSchema,
    ImportList: ImportListSchema,
    ImportStatus: ImportStatusSchema,
    ImportTask: ImportTaskSchema,
    ImportTaskSummary: ImportTaskSummarySchema,
    ImportTaskSummaryApplications: ImportTaskSummaryApplicationsSchema,
    ImportTaskSummaryServers: ImportTaskSummaryServersSchema,
    ImportTaskSummaryWaves: ImportTaskSummaryWavesSchema,
    ListImportsResponse: ListImportsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    PositiveInteger: PositiveIntegerSchema,
    S3BucketName: S3BucketNameSchema,
    S3BucketSource: S3BucketSourceSchema,
    S3Key: S3KeySchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListImports', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListimportsModel.ListImportsQuery,
    headers: ListimportsModel.ListImportsHeaders,
    body: ListimportsModel.ListImportsBody,
    response: {
      200: 'ListImportsResponse',
      480: 'UninitializedAccountException',
      481: 'ValidationException',
    },
    detail: { tags: [], description: 'List imports.', operationId: 'ListImports' },
  })
