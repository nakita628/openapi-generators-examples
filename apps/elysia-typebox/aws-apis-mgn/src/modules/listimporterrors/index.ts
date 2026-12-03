import { Elysia } from 'elysia'
import {
  ApplicationIDSchema,
  BoundedStringSchema,
  ISO8601DatetimeStringSchema,
  ImportErrorDataSchema,
  ImportErrorTypeSchema,
  ImportErrorsSchema,
  ImportTaskErrorSchema,
  LargeBoundedStringSchema,
  ListImportErrorsResponseSchema,
  PaginationTokenSchema,
  PositiveIntegerSchema,
  SourceServerIDSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  WaveIDSchema,
} from '../../components/schemas'
import { ListimporterrorsModel } from './model'

export const listimporterrors = new Elysia()
  .model({
    ApplicationID: ApplicationIDSchema,
    BoundedString: BoundedStringSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    ImportErrorData: ImportErrorDataSchema,
    ImportErrorType: ImportErrorTypeSchema,
    ImportErrors: ImportErrorsSchema,
    ImportTaskError: ImportTaskErrorSchema,
    LargeBoundedString: LargeBoundedStringSchema,
    ListImportErrorsResponse: ListImportErrorsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    PositiveInteger: PositiveIntegerSchema,
    SourceServerID: SourceServerIDSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    WaveID: WaveIDSchema,
  })
  .post('/ListImportErrors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListimporterrorsModel.ListImportErrorsQuery,
    headers: ListimporterrorsModel.ListImportErrorsHeaders,
    body: ListimporterrorsModel.ListImportErrorsBody,
    response: {
      200: 'ListImportErrorsResponse',
      480: 'UninitializedAccountException',
      481: 'ValidationException',
    },
    detail: { tags: [], description: 'List import errors.', operationId: 'ListImportErrors' },
  })
