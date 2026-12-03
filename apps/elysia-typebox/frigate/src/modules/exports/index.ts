import { Elysia } from 'elysia'
import {
  BatchExportBodySchema,
  BatchExportItemSchema,
  BatchExportResponseSchema,
  BatchExportResultModelSchema,
  ExportBulkDeleteBodySchema,
  ExportBulkReassignBodySchema,
  ExportModelSchema,
  ExportStreamEnumSchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ExportsModel } from './model'

export const exports = new Elysia()
  .model({
    BatchExportBody: BatchExportBodySchema,
    BatchExportItem: BatchExportItemSchema,
    BatchExportResponse: BatchExportResponseSchema,
    BatchExportResultModel: BatchExportResultModelSchema,
    ExportBulkDeleteBody: ExportBulkDeleteBodySchema,
    ExportBulkReassignBody: ExportBulkReassignBodySchema,
    ExportModel: ExportModelSchema,
    ExportStreamEnum: ExportStreamEnumSchema,
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/exports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportsModel.get_exports_exports_getQuery,
    response: { 200: ExportsModel.get_exports_exports_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Get exports',
      description:
        '**Access:** Any authenticated user.\n\nGets all exports from the database for cameras the user has access to.\n    Returns a list of exports ordered by date (most recent first).',
      operationId: 'get_exports_exports_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .post('/exports/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchExportBody',
    response: { 200: 'BatchExportResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Start recording export batch',
      description:
        '**Access:** Any authenticated user.\n\nStarts recording exports for a batch of items, each with its own camera and time range, and assigns them to a single export case. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.',
      operationId: 'export_recordings_batch_exports_batch_post',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/exports/:export_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.get_export_exports__export_id__getParams,
    response: { 200: 'ExportModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Get a single export',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets a specific export by ID. The user must have access to the camera\n    associated with the export.',
      operationId: 'get_export_exports__export_id__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .post('/exports/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportBulkDeleteBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Bulk delete exports',
      description:
        '**Access:** Admin role required.\n\nDeletes one or more exports by ID. All IDs must exist and none can be in-progress.',
      operationId: 'bulk_delete_exports_exports_delete_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/exports/reassign', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportBulkReassignBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Bulk reassign exports to a case',
      description:
        '**Access:** Admin role required.\n\nAssigns or unassigns one or more exports to/from a case. All IDs must exist.',
      operationId: 'bulk_reassign_exports_exports_reassign_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
