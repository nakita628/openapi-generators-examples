import { Hono } from 'hono'
import { getAuditCaseIndexHandler } from '../routes'

export const auditCaseHandler = new Hono().get(
  '/audit-case/',
  getAuditCaseIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
