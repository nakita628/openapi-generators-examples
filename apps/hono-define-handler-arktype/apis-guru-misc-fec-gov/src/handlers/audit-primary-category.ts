import { Hono } from 'hono'
import { getAuditPrimaryCategoryIndexHandler } from '../routes'

export const auditPrimaryCategoryHandler = new Hono().get(
  '/audit-primary-category/',
  getAuditPrimaryCategoryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
