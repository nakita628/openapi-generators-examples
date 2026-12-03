import { Hono } from 'hono'
import { getOrganizationsOrgIdAuditLogsHandler } from '../routes'

export const organizationsHandler = new Hono().get(
  '/organizations/:orgId/audit-logs',
  getOrganizationsOrgIdAuditLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
