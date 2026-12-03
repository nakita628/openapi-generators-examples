import { Hono } from 'hono'
import { getAuditCategoryIndexHandler } from '../routes'

export const auditCategoryHandler = new Hono().get(
  '/audit-category/',
  getAuditCategoryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
