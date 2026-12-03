import { Hono } from 'hono'
import { getCmsAuditLogs202609Handler, postCmsAuditLogs202609ExportHandler } from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/audit-logs/2026-09',
    getCmsAuditLogs202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/audit-logs/2026-09/export',
    postCmsAuditLogs202609ExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
