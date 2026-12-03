import { Hono } from 'hono'
import { getCaseCountAnalyticsByNormPartyHandler } from '../routes'

export const caseCountAnalyticsByNormPartyHandler = new Hono().get(
  '/caseCountAnalyticsByNormParty',
  getCaseCountAnalyticsByNormPartyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
