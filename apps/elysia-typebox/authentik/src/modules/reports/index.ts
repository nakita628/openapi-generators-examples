import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  ContentTypeSchema,
  DataExportSchema,
  GenericErrorSchema,
  PaginatedDataExportListSchema,
  PaginationSchema,
  PartialUserSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    ContentType: ContentTypeSchema,
    DataExport: DataExportSchema,
    GenericError: GenericErrorSchema,
    PaginatedDataExportList: PaginatedDataExportListSchema,
    Pagination: PaginationSchema,
    PartialUser: PartialUserSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/reports/exports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.reports_exports_listQuery,
    response: { 200: 'PaginatedDataExportList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['reports'],
      operationId: 'reports_exports_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/reports/exports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.reports_exports_retrieveParams,
    response: { 200: 'DataExport', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['reports'],
      operationId: 'reports_exports_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/reports/exports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.reports_exports_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['reports'],
      operationId: 'reports_exports_destroy',
      security: [{ authentik: [] }],
    },
  })
