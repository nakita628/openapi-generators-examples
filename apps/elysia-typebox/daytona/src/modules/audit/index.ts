import { Elysia } from 'elysia'
import { AuditLogSchema, PaginatedAuditLogsSchema } from '../../components/schemas'
import { AuditModel } from './model'

export const audit = new Elysia()
  .model({ AuditLog: AuditLogSchema, PaginatedAuditLogs: PaginatedAuditLogsSchema })
  .get('/audit/organizations/:organizationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuditModel.getOrganizationAuditLogsParams,
    query: AuditModel.getOrganizationAuditLogsQuery,
    response: { 200: 'PaginatedAuditLogs' },
    detail: {
      tags: ['audit'],
      summary: 'Get audit logs for organization',
      operationId: 'getOrganizationAuditLogs',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
