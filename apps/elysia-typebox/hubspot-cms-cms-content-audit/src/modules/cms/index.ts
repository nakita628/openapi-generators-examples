import { Elysia, t } from 'elysia'
import {
  CmsAuditLoggingExportFiltersSchema,
  CmsAuditLoggingExportSettingsSchema,
  CollectionResponsePublicAuditLogSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  PublicAuditLogSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    CmsAuditLoggingExportFilters: CmsAuditLoggingExportFiltersSchema,
    CmsAuditLoggingExportSettings: CmsAuditLoggingExportSettingsSchema,
    CollectionResponsePublicAuditLog: CollectionResponsePublicAuditLogSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    PublicAuditLog: PublicAuditLogSchema,
  })
  .get('/cms/audit-logs/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsAuditLogs202609CmsAuditLogsV3Query,
    response: { 200: 'CollectionResponsePublicAuditLog', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve logs',
      description:
        'Retrieve audit logs for the CMS in your HubSpot account. This endpoint allows you to filter logs by user, event type, object type, and object ID. It supports pagination and sorting, making it easier to navigate through large sets of log data. Use this endpoint to monitor changes and activities within your CMS.',
      operationId: 'get-/cms/audit-logs/2026-09_/cms/audit-logs/v3',
      security: [{ oauth2: ['cms.audit_logs.read'] }],
    },
  })
  .post('/cms/audit-logs/2026-09/export', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CmsAuditLoggingExportSettings',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Export Logs',
      description:
        'Export CMS audit logs based on specified settings. This endpoint allows users to export logs in various formats such as XLS, XLSX, or CSV. The request requires specifying details like the email, portal ID, and recipient user IDs. This is useful for auditing and monitoring changes within the CMS.',
      operationId: 'post-/cms/audit-logs/2026-09/export_/cms/audit-logs/2026-03/export',
      security: [{ oauth2: ['cms.audit_logs.read'] }],
    },
  })
