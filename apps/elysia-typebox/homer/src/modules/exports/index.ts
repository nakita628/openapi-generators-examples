import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  ExportRequestSchema,
  ExportResponseSchema,
  ExportStatusResponseSchema,
  FieldErrorSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { ExportsModel } from './model'

export const exports = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    ExportRequest: ExportRequestSchema,
    ExportResponse: ExportResponseSchema,
    ExportStatusResponse: ExportStatusResponseSchema,
    FieldError: FieldErrorSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .post('/exports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportRequest',
    response: {
      201: 'ExportResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Exports'],
      summary: 'Create export (PCAP/TEXT)',
      operationId: 'exportsCreate',
    },
  })
  .get('/exports/:exportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.exportsGetParams,
    response: {
      200: 'ExportStatusResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Exports'], summary: 'Export status', operationId: 'exportsGet' },
  })
  .get('/exports/:exportId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.exportsDownloadParams,
    response: {
      200: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Exports'], summary: 'Download export file', operationId: 'exportsDownload' },
  })
