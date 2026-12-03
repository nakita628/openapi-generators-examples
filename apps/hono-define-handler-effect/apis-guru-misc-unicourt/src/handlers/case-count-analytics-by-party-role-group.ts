import { Hono } from 'hono'
import { getCaseCountAnalyticsByPartyRoleGroupHandler } from '../routes'

export const caseCountAnalyticsByPartyRoleGroupHandler = new Hono().get(
  '/caseCountAnalyticsByPartyRoleGroup',
  getCaseCountAnalyticsByPartyRoleGroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
