import { Hono } from 'hono'
import { getAuditRecordsHandler } from '../routes'

export const auditHandler = new Hono().get(
  '/audit/records',
  getAuditRecordsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
