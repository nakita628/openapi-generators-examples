import { Hono } from 'hono'
import { getAuditOrganizationsOrganizationIdHandler } from '../routes'

export const auditHandler = new Hono().get(
  '/audit/organizations/:organizationId',
  getAuditOrganizationsOrganizationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
