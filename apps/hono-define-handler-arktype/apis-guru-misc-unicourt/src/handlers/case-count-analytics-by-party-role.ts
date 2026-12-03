import { Hono } from 'hono'
import { getCaseCountAnalyticsByPartyRoleHandler } from '../routes'

export const caseCountAnalyticsByPartyRoleHandler = new Hono().get(
  '/caseCountAnalyticsByPartyRole',
  getCaseCountAnalyticsByPartyRoleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
