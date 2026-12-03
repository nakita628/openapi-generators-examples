import { Elysia } from 'elysia'
import {
  AuditLogSchema,
  AuditLogActorSchema,
  AuditLogWithCursorSchema,
  CursorSchema,
  ErrorSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    AuditLog: AuditLogSchema,
    AuditLogActor: AuditLogActorSchema,
    AuditLogWithCursor: AuditLogWithCursorSchema,
    Cursor: CursorSchema,
    Error: ErrorSchema,
  })
  .get('/organizations/:orgId/audit-logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationAuditLogsParams,
    query: OrganizationsModel.listOrganizationAuditLogsQuery,
    response: {
      200: OrganizationsModel.listOrganizationAuditLogsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Audit Logs'],
      summary: 'List organization audit logs',
      description:
        'Retrieve audit logs for a specific organization with optional filtering and pagination.\n',
      operationId: 'list-organization-audit-logs',
    },
  })
