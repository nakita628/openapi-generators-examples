import { Hono } from 'hono'
import {
  getAccountInfo202609ActivityAuditLogsHandler,
  getAccountInfo202609ActivityLoginHandler,
  getAccountInfo202609ActivitySecurityHandler,
} from '../routes'

export const accountInfoHandler = new Hono()
  .get(
    '/account-info/2026-09/activity/audit-logs',
    getAccountInfo202609ActivityAuditLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account-info/2026-09/activity/login',
    getAccountInfo202609ActivityLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account-info/2026-09/activity/security',
    getAccountInfo202609ActivitySecurityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
