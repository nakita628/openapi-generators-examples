import { Elysia, t } from 'elysia'
import {
  ActionResponseWithSingleResultURISchema,
  ErrorDetailSchema,
  FilterSchema,
  FilterGroupSchema,
  PublicCrmSearchRequestSchema,
  PublicExportListRequestSchema,
  PublicExportRequestSchema,
  PublicExportResponseSchema,
  PublicExportViewRequestSchema,
  StandardErrorSchema,
  TaskLocatorSchema,
} from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({
    ActionResponseWithSingleResultURI: ActionResponseWithSingleResultURISchema,
    ErrorDetail: ErrorDetailSchema,
    Filter: FilterSchema,
    FilterGroup: FilterGroupSchema,
    PublicCrmSearchRequest: PublicCrmSearchRequestSchema,
    PublicExportListRequest: PublicExportListRequestSchema,
    PublicExportRequest: PublicExportRequestSchema,
    PublicExportResponse: PublicExportResponseSchema,
    PublicExportViewRequest: PublicExportViewRequestSchema,
    StandardError: StandardErrorSchema,
    TaskLocator: TaskLocatorSchema,
  })
  .post('/crm/exports/2026-09/export/async', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicExportRequest',
    response: { 202: 'TaskLocator', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Start an export',
      description: 'Begins exporting CRM data for the portal as specified in the request body',
      operationId: 'post-/crm/exports/2026-09/export/async_start',
      security: [{ oauth2: ['crm.export'] }],
    },
  })
  .get('/crm/exports/2026-09/export/async/tasks/:taskId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmExports202609ExportAsyncTasksTaskIdStatusGetStatusParams,
    response: { 200: 'ActionResponseWithSingleResultURI', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Get the status of the export including the URL to download the file',
      description:
        'Returns the status of the export with taskId, including the URL of the resulting file if the export status is COMPLETE',
      operationId: 'get-/crm/exports/2026-09/export/async/tasks/{taskId}/status_getStatus',
      security: [{ oauth2: ['crm.export'] }],
    },
  })
  .get('/crm/exports/2026-09/export/:exportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmExports202609ExportExportIdGetByIdParams,
    response: { 200: 'PublicExportResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve details of a specific export by its unique ID.',
      description:
        'Retrieve detailed information about a specific CRM export, including its current state and properties.',
      operationId: 'get-/crm/exports/2026-09/export/{exportId}_getById',
      security: [{ oauth2: ['crm.export'] }],
    },
  })
