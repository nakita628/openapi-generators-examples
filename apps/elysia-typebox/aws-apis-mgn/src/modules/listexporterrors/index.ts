import { Elysia } from 'elysia'
import {
  ExportErrorDataSchema,
  ExportErrorsSchema,
  ExportTaskErrorSchema,
  ISO8601DatetimeStringSchema,
  LargeBoundedStringSchema,
  ListExportErrorsResponseSchema,
  PaginationTokenSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListexporterrorsModel } from './model'

export const listexporterrors = new Elysia()
  .model({
    ExportErrorData: ExportErrorDataSchema,
    ExportErrors: ExportErrorsSchema,
    ExportTaskError: ExportTaskErrorSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    LargeBoundedString: LargeBoundedStringSchema,
    ListExportErrorsResponse: ListExportErrorsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListExportErrors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListexporterrorsModel.ListExportErrorsQuery,
    headers: ListexporterrorsModel.ListExportErrorsHeaders,
    body: ListexporterrorsModel.ListExportErrorsBody,
    response: {
      200: 'ListExportErrorsResponse',
      480: 'UninitializedAccountException',
      481: 'ValidationException',
    },
    detail: { tags: [], description: 'List export errors.', operationId: 'ListExportErrors' },
  })
